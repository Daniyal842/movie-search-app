import { error } from "console";

export async function GET(request: Request) {
    const { searchParams } = new URL(request.url);
    const query = searchParams.get('q');

    if (!query) {
        return Response.json({ error: "No search term provided" }, { status: 400 });
    }

    const res = await fetch(
        `https://www.omdbapi.com/?apikey=${process.env.OMDB_API_KEY}&s=${query}`
    );

    const data = await res.json();

    return Response.json(data);
}