import Link from "next/link";

type MovieCardProps = {
    imdbID: string;
    Title: string;
    Year: string;
    Poster: string;
};

export default function MovieCard({imdbID, Title, Year, Poster}: MovieCardProps) {
    return (
        <Link href={`/movie/${imdbID}`}
        className="bg-neutral-900 border border-neutral-800 rounded-lg overflow-hidden hover:border-neutral-500 transition">
            {Poster !== 'N/A' ? (
                <img src={Poster} alt={Title} className="w-full h-64 object-cover"/>
            ) : (
                <div className="w-full h-64 bg-neutral-800 flex items-center justify-center text-neutral-500">
                    No Image
                </div>
            )}
            <div className="p-3">
                <p className="font-semibold text-sm truncate text-white">{Title}</p>
                <p className="text-neutral-400 text-sm">{Year}</p>
            </div>
        </Link>
    );
}