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
        className="border rounded-lg overflow-hidden hover:shadow-lg transition">
            {Poster !== 'N/A' ? (
                <img src={Poster} alt={Title} className="w-full h-64 object-cover"/>
            ) : (
                <div className="w-full h-64 bg-gray-200 flex items-center justify-center text-gray-400">
                    No Image
                </div>
            )}
            <div className="p-3">
                <p className="font-semibold text-sm truncate">{Title}</p>
                <p className="text-gray-500 text-sm">{Year}</p>
            </div>
        </Link>
    );
}