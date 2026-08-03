import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default async function MovieDetail({
    params,
}: {
    params: Promise<{id: string}>;
}) {
    const {id} = await params;
    const res = await fetch(
        `https://www.omdbapi.com/?apikey=${process.env.OMDB_API_KEY}&i=${id}`
    );
    const movie = await res.json();

    if (movie.Response === 'False') {
        return (
            <div className="max-w-2xl mx-auto p-8">
                <Link href="/" className="text-blue-600 hover:underline flex items-center gap-1">
                <ArrowLeft size={18}/>Back to search</Link>
                <p className="mt-4 text-gray-500">Movie not found</p>
            </div>
        );
    }
    
    return (
        <div className="max-w-2xl mx-auto p-8">
            <Link href='/' className="text-blue-600 hover:underline flex items-center gap-1">
             <ArrowLeft size={18}/>Back to search</Link>

            <h1 className="text-3xl font-bold mb-4">{movie.Title}</h1>
            {movie.Poster !== 'N/A' && (
                <img src={movie.Poster} alt={movie.Title} className="w-48 mb-4 rounded"/>
            )}
            <p className="mb-2"><strong>Year:</strong>{movie.Year}</p>
            <p className="mb-2"><strong>Genre:</strong>{movie.Genre}</p>
            <p className="mb-2"><strong>Plot:</strong>{movie.Plot}</p>
        </div>
    );
}