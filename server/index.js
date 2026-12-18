import dotenv from 'dotenv';
import { fileURLToPath, pathToFileURL } from 'node:url';
import express from 'express';
import cors from 'cors';
import { GoogleGenAI } from '@google/genai';

const rootEnvPath = fileURLToPath(new URL('../.env', import.meta.url));
const envResult = dotenv.config({ path: rootEnvPath, override: true });
if (envResult.error && envResult.error.code !== 'ENOENT') {
  console.error('[config] Failed to load root .env:', envResult.error.message);
}
console.info('[config] Root .env loaded:', !envResult.error);
console.info('[config] Gemini API key present:', Boolean(process.env.GEMINI_API_KEY?.trim()));
console.info('[config] Gemini model:', process.env.GEMINI_MODEL || 'gemini-3.8-flash');

const app = express();
app.use(cors({ origin: process.env.FRONTEND_ORIGIN || 'http://localhost:5173' }));
app.use(express.json({ limit: '100kb' }));
const sendError = (res, status, message) => res.status(status).json({ success: false, message });

app.get('/api/health', (_req, res) => res.json({ success: true, message: 'API is healthy', data: { geminiConfigured: Boolean(process.env.GEMINI_API_KEY), model: process.env.GEMINI_MODEL || 'gemini-3.8-flash' } }));

const validTime = (value) => typeof value === 'string' && /^([01]\d|2[0-3]):[0-5]\d$/.test(value);
function validateRequest(data) {
  if (!data || !Array.isArray(data.subjects) || !data.subjects.length) return 'Add at least one subject and its topics.';
  if (!/^\d{4}-\d{2}-\d{2}$/.test(data.examDate || '') || data.examDate <= new Date().toISOString().slice(0, 10)) return 'Choose a valid exam date in the future.';
  if (!Number.isFinite(data.hoursPerDay) || data.hoursPerDay < 0.5 || data.hoursPerDay > 16) return 'Daily study hours must be between 0.5 and 16.';
  if (!Array.isArray(data.daysAvailable) || !data.daysAvailable.length) return 'Select at least one available study day.';
  if (!validTime(data.preferredStartTime || '')) return 'Choose a valid preferred start time.';
  for (const subject of data.subjects) {
    if (!subject.name?.trim() || !Array.isArray(subject.topics) || !subject.topics.length) return 'Every subject needs a name and at least one topic.';
    if (subject.topics.some((topic) => !topic.name?.trim() || !['Easy', 'Medium', 'Hard'].includes(topic.difficulty))) return 'Each topic needs a name and difficulty level.';
  }
  return null;
}

app.post('/api/study-planner/generate', async (req, res) => {
  console.info('[study-planner] request received');
  const issue = validateRequest(req.body);
  if (issue) { console.warn('[study-planner] validation failed:', issue); return sendError(res, 400, issue); }
  console.info('[study-planner] request validated');
  if (!process.env.GEMINI_API_KEY?.trim()) return sendError(res, 503, 'AI planner is not configured. Add GEMINI_API_KEY to the backend .env file.');
  try {
    console.info('[study-planner] Gemini request started');
    const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
    const response = await ai.models.generateContent({
      model: process.env.GEMINI_MODEL || 'gemini-3.8-flash',
      contents: `Create a realistic personalized study timetable based on the complete student data below. Analyze all syllabus topics, prioritizing hard topics and weak subjects/topics. Schedule on available days from today through before the exam, respect the maximum daily study hours, include 5-10 minute breaks between sessions (breaks do not count as study sessions), revisions, practice tests, and final revision. Honor preferred start time. Return only JSON shaped as {"sessions":[{"date":"YYYY-MM-DD","subject":"...","topic":"...","startTime":"HH:mm","endTime":"HH:mm","duration":45,"type":"Learning|Revision|Practice Test","priority":"High|Medium|Low","explanation":"..."}]}. Each study session must have positive duration and fit within daily study-hour limit.\nStudent data: ${JSON.stringify(req.body)}`,
      config: { responseMimeType: 'application/json', responseSchema: { type: 'OBJECT', properties: { sessions: { type: 'ARRAY', items: { type: 'OBJECT', properties: { date: { type: 'STRING' }, subject: { type: 'STRING' }, topic: { type: 'STRING' }, startTime: { type: 'STRING' }, endTime: { type: 'STRING' }, duration: { type: 'NUMBER' }, type: { type: 'STRING', enum: ['Learning', 'Revision', 'Practice Test'] }, priority: { type: 'STRING', enum: ['High', 'Medium', 'Low'] }, explanation: { type: 'STRING' } }, required: ['date','subject','topic','startTime','endTime','duration','type','priority','explanation'] } } }, required: ['sessions'] } },
    });
    console.info('[study-planner] Gemini response received');
    const responseText = response.text;
    if (typeof responseText !== 'string' || !responseText.trim()) return sendError(res, 502, 'Gemini returned an empty response. Please try again.');
    let output;
    try { output = JSON.parse(responseText); } catch { return sendError(res, 502, 'Gemini returned invalid JSON. Please try again.'); }
    if (!Array.isArray(output.sessions) || !output.sessions.length) return sendError(res, 502, 'Gemini returned an empty timetable. Adjust your details and try again.');
    const days = new Set(req.body.daysAvailable);
    const earliest = new Date().toISOString().slice(0,10);
    const sessions = output.sessions.map((s) => {
      if (!s.subject || !s.topic || !s.explanation || !validTime(s.startTime) || !validTime(s.endTime) || !Number.isFinite(s.duration) || s.duration <= 0 || !['Learning','Revision','Practice Test'].includes(s.type) || !['High','Medium','Low'].includes(s.priority) || !/^\d{4}-\d{2}-\d{2}$/.test(s.date) || s.date < earliest || s.date >= req.body.examDate) throw new Error('invalid');
      const start = s.startTime.split(':').reduce((h,m) => h * 60 + Number(m), 0);
      const end = s.endTime.split(':').reduce((h,m) => h * 60 + Number(m), 0);
      if (end <= start || end-start !== s.duration || end-start > req.body.hoursPerDay * 60 || !days.has(new Date(`${s.date}T00:00:00`).toLocaleDateString('en-US',{weekday:'long'}))) throw new Error('invalid');
      return { ...s, id: `ai-${Date.now()}-${crypto.randomUUID()}`, completed: false };
    });
    const totals = new Map();
    sessions.forEach((s) => totals.set(s.date, (totals.get(s.date) || 0) + s.duration));
    if ([...totals.values()].some((minutes) => minutes > req.body.hoursPerDay * 60)) throw new Error('invalid');
    console.info('[study-planner] response status 200');
    return res.status(200).json({ success: true, message: 'AI timetable generated successfully', data: { sessions, generatedBy: 'Gemini' } });
  } catch (error) {
    const status = error.status || error.statusCode;
    console.error('[study-planner] Gemini API failure:', { status, message: error.message });
    if (status === 401 || status === 403) return sendError(res, 502, 'Gemini rejected the API key. Check GEMINI_API_KEY on the server.');
    if (status === 429) return sendError(res, 503, 'Gemini quota or rate limit reached. Try again later.');
    if (error.message === 'invalid') return sendError(res, 502, 'Gemini returned invalid or impractical timetable data. Please regenerate.');
    return sendError(res, 502, 'Gemini API request failed. Check the server connection and try again.');
  }
});

app.use((error, _req, res, next) => {
  console.error('[api] request failed:', error.message);
  if (res.headersSent) return next(error);
  return sendError(res, error.type === 'entity.too.large' ? 413 : 400, error.type === 'entity.too.large' ? 'Request body is too large.' : 'Request body must contain valid JSON.');
});
app.use((_req, res) => sendError(res, 404, 'API route not found.'));

// Vercel imports the Express app as a serverless function. Keep the local
// listener for `npm run server` without starting a second server on import.
if (process.argv[1] && pathToFileURL(process.argv[1]).href === import.meta.url) {
  const port = Number(process.env.PORT || 3001);
  app.listen(port, () => console.log(`Study planner API listening on ${port}`));
}

export default app;
