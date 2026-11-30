"use client"
import { addMovie } from "@/app/actions";
import { randomTitle, randomCast } from "@/app/moviegen";

export function AddMovieButtonExample() {
    function addMovieExample() {
        // Look at actions.ts to see what this is doing :3
        addMovie(randomTitle(), "2026", randomCast());
    }
    return <button onClick={addMovieExample} className="border p-1 bg-slate-100 hover:bg-slate-200">Add movie</button>
}