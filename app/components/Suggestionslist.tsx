import Link from "next/link";

type SuggestionsListProps = {
    suggestions: any[];
};

export default function SuggestionsList({suggestions}: SuggestionsListProps) {
if (suggestions.length === 0) return null;

return (
    <ul className="absolute z-10 bg-white border rounded w-full shadow-lg mb-6">
        {suggestions.map((movie: any) => (
            <li key={movie.imdbID}>
                <Link href={`/movie/${movie.imdbID}`}
                className="flex items-center gap-2 p-2 hover:bg-gray-100"/>
                {movie.Poster !== 'N/A' && (
                    <img src={movie.Poster} alt={movie.Title} 
                    className="w-8 h-12 object-cover rounded"/>
                )}
                <span className="text-sm">{movie.Title} ({movie.Year})</span>
            </li>
        ))}
    </ul>
);
}