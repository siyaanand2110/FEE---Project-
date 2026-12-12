import { useEffect, useState } from 'react';
import { searchStudyResources } from '../services/studyResourceApi';

export default function StudyResources({ subject, isDarkMode }) {
  const [resourceResult, setResourceResult] = useState({ subject: '', status: 'idle', books: [], error: '' });

  useEffect(() => {
    if (!subject) return undefined;
    const controller = new AbortController();
    searchStudyResources(subject, controller.signal)
      .then((books) => setResourceResult({ subject, status: 'success', books, error: '' }))
      .catch((err) => {
        if (err.name !== 'AbortError') {
          setResourceResult({ subject, status: 'error', books: [], error: err.message || 'Unable to load resources.' });
        }
      });
    return () => controller.abort();
  }, [subject]);

  if (!subject) return null;
  const isCurrentSubject = resourceResult.subject === subject;
  const status = isCurrentSubject ? resourceResult.status : 'loading';
  const books = isCurrentSubject ? resourceResult.books : [];
  const error = isCurrentSubject ? resourceResult.error : '';

  return (
    <section className={`rounded-2xl border p-5 ${isDarkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200 shadow-sm'}`}>
      <h2 className="text-xl font-bold">Study resources</h2>
      <p className="mb-4 text-base text-slate-500">Book search results from Open Library for &quot;{subject}&quot;.</p>
      {status === 'loading' && <p className="text-sm text-slate-500">Searching books...</p>}
      {status === 'error' && <p role="alert" className="text-sm text-red-500">{error}</p>}
      {status === 'success' && books.length === 0 && <p className="text-sm text-slate-500">No books found for this subject.</p>}
      {status === 'success' && books.length > 0 && (
        <ul className="grid gap-3 sm:grid-cols-2">
          {books.map((book) => (
            <li key={book.id} className="rounded-xl border border-slate-200 p-3 dark:border-slate-700">
              <a href={book.url} target="_blank" rel="noreferrer" className="text-base font-semibold text-blue-600 hover:underline">{book.title}</a>
              <p className="mt-1 text-sm text-slate-500">{book.authors}</p>
              <p className="text-sm text-slate-500">First published: {book.year}</p>
            </li>
          ))}
        </ul>
      )}
      <p className="mt-4 text-sm text-slate-400">Resource metadata is provided by Open Library; availability may vary.</p>
    </section>
  );
}
