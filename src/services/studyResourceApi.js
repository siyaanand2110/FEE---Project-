const OPEN_LIBRARY_URL = 'https://openlibrary.org/search.json';

// Search Open Library for books related to a subject. No API key is required.
export async function searchStudyResources(subject, signal) {
  const query = subject.trim();
  if (!query) return [];

  const url = `${OPEN_LIBRARY_URL}?q=${encodeURIComponent(query)}&limit=6&fields=key,title,author_name,first_publish_year`;
  const response = await fetch(url, { signal });
  if (!response.ok) throw new Error(`Book search failed (${response.status}).`);

  const data = await response.json();
  return (data.docs || []).map((book) => ({
    id: book.key,
    title: book.title || 'Untitled book',
    authors: Array.isArray(book.author_name) ? book.author_name.slice(0, 2).join(', ') : 'Author not listed',
    year: book.first_publish_year || 'Year not listed',
    url: book.key ? `https://openlibrary.org${book.key}` : 'https://openlibrary.org',
  }));
}
