const OMDB_BASE_URL =
  import.meta.env.VITE_OMDB_BASE_URL || 'http://www.omdbapi.com/';
const OMDB_API_KEY = import.meta.env.VITE_OMDB_API_KEY;

if (!OMDB_API_KEY) {
  console.warn('Missing VITE_OMDB_API_KEY in environment variables');
}

export const omdbConfig = {
  baseUrl: OMDB_BASE_URL.replace(/\/+$/, ''),
  apiKey: OMDB_API_KEY || '',
};
