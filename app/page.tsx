'use client'
import Link from "next/link";
import { useState } from "react"

export default function Home() {
  const [query, setQuery] = useState('');
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(false);

  async function handleSearch(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    const res = await fetch(`api/movies?q=${query}`);
    const data = await res.json();
    setMovies(data.Search || []);
    setLoading(false);
  }

  return (
    <div className="max-w-2xl mx-auto p-8">
      <h1 className="text-3xl font-bold mb-6">Movies Search</h1>

      <form onSubmit={handleSearch} className="flex gap-2 mb-6">
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search for movies...."
          className="flex-1 border border-gray-300 rounded px-4 py-2"
        />
        <button
          disabled={loading}
          type="submit"
          className="bg-blue-600 text-white px-4 py-2 hover:bg-blue-700 
          disabled:opacity-50 disabled:cursor-not-allowed">
          {loading ? "Searching..." : "Search"}
        </button>
      </form>

      {loading && <p className="text-gray-500">Loading...</p>}

      {!loading && movies.length === 0 && query &&
        <p className="text-gray-500">No Result founde</p>
      }

      <ul className="space-y-4">
        {movies.map((movie: any) => (

          <li key={movie.imdbID} className="flex items-center gap-4 border-b pb-4">
            <Link href={`/movie/${movie.imdbID}`} className="flex items-center gap-4">
              {movie.Poster !== 'N/A' && (
                <img
                  src={movie.Poster}
                  alt={movie.Title}
                  className="w-16 h-24 object-cover rounded" />
              )}
              <span>{movie.Title} ({movie.Year})</span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}