// Vercel maps this file to POST /api/study-planner/generate.
// Reuse the existing Express route and timetable-generation logic.
import app from '../../server/index.js';

// Gemini can take longer than a short serverless request window. Keep the
// function alive long enough for the existing generation request to finish.
export const maxDuration = 60;

export default function handler(req, res) {
  return app(req, res);
}
