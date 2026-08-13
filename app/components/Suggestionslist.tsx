import Link from "next/link";

type SuggestionsListProps = {
    suggestions: any[];
};

export default function SuggestionsList({ suggestions }: SuggestionsListProps) {
    if (suggestions.length === 0) return null;

    return (
        <ul className="absolute z-10 bg-neutral-900 border border-neutral-700 rounded w-full shadow-lg mb-6">
            {suggestions.map((movie: any) => (
                <li key={movie.imdbID}>
                    <Link href={`/movie/${movie.imdbID}`}
                        className="flex items-center gap-2 p-2 hover:bg-neutral-800">
                        {movie.Poster !== 'N/A' && (
                            <img src={movie.Poster} alt={movie.Title}
                                className="w-8 h-12 object-cover rounded" />
                        )}
                        <span className="text-sm text-neutral-200">{movie.Title} ({movie.Year})</span>
                    </Link>
                </li>
            ))}
        </ul>
    );
}