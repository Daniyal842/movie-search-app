
export async function GET(request: Request) {
    const { searchParams } = new URL(request.url);
    const query = searchParams.get('q');

    if (!query) {
        return Response.json({ error: "No search term provided" }, { status: 400 });
    }

    try {
        const res = await fetch(
            `https://www.omdbapi.com/?apikey=${process.env.OMDB_API_KEY}&s=${query}`
        );

        if (!res.ok) {
            return Response.json({error: "OMDb API request failed"}, {status:502});
        }

        const data = await res.json();
        return Response.json(data);
    } catch (error) {
        return Response.json({error: "Somthing went wrong. Please try again."}, {status: 500})
    }
}