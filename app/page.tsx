"use client";
import { useState } from "react";
import Link from "next/link";

export default function Home() {
    const [movie, setMovie] = useState("");
    const [data, setData] = useState<any>(null);

    const getMovie = async () => {
        const res = await fetch(`/api/getMovie?title=${movie}`);
        const json = await res.json();
        setData(json);
    };

    return (
        <div style={{ padding: "20px", textAlign: "center" }}>
            <Link href="/about">About</Link>

            <h1>Horror Movie Finder 👻</h1>

            <input
                type="text"
                placeholder="Enter horror movie"
                onChange={(e) => setMovie(e.target.value)}
                style={{ padding: "10px", margin: "10px" }}
            />

            <button onClick={getMovie} style={{ padding: "10px" }}>
                Search
            </button>

            {data && (
                <div style={{ marginTop: "20px" }}>
                    <h2>{data.Title}</h2>
                    <p>{data.Year}</p>
                    <img src={data.Poster} width="200" />
                </div>
            )}
        </div>
    );
}