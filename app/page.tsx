'use client'
import { useState } from "react"
import { Search } from "lucide-react";
import MovieCard from "./components/Moviecard";
import SearchForm from "./components/Searchform";

export default function Home() {
  const [query, setQuery] = useState('');
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  async function handleSearch(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const res = await fetch(`/api/movies?q=${query}`);
      const data = await res.json();

      if (!res.ok) {
        setError(data.error || `Somthing went wrong (status ${res.status})`);
        setMovies([]);
      } else if (data.error) {
        setError(data.error);
        setMovies([]);
      } else {
        setMovies(data.Search || []);
      }
    } catch (err) {
      setError("Could not connect. check your internet connection.");
      setMovies([]);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="max-w-2xl mx-auto p-8">
      <h1 className="text-3xl font-bold mb-6 text-white">Movies Search</h1>

      <SearchForm query={query} setQuery={setQuery} onSearch={handleSearch} loading={loading}/>

      {loading && <p className="text-gray-500">Loading...</p>}

      {!loading && movies.length === 0 && query &&
        <p className="text-gray-500">No Result founde</p>
      }

      <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
        {movies.map((movie: any) => (
          <MovieCard key={movie.imdbID} {...movie}/>
        ))}
      </div>
    </div>
  );
}