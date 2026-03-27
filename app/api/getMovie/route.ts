import { NextRequest, NextResponse } from "next/server";

export const dynamic = "force-dynamic";

export async function GET(req: NextRequest) {
    const title = req.nextUrl.searchParams.get("title");

    if (!title) {
        return NextResponse.json({ error: "No title provided" });
    }

    const res = await fetch(
        `http://www.omdbapi.com/?t=${title}&apikey=${process.env.OMDB_API_KEY}`
    );

    const data = await res.json();

    return NextResponse.json(data);
}