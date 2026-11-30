"use client";
// import { useState } from "react";
import { Movie } from "@/app/types";
import { deleteMovie } from "@/app/actions";
// import EditMovieForm from "@/app/components/EditMovieForm";

interface MovieCardProps {
    movie: Movie;
    onEdit: () => void;
}
export default function MovieCard({ movie, onEdit }: MovieCardProps) {
    // handles the disabling of edits for the movie on this card
    const handleEdit = () => {
        onEdit();
    };

    // handles deleting the movie on this card
    function handleDelete() {
        deleteMovie(movie.id);
    }
    return (
        <div className="border p-2 bg-slate-50">
            <h1 className="text-xl">{movie.title}</h1>
            <p>{movie.release_year}</p>
            <h2 className="text-lg">Actors</h2>
            <ul className="pl-4 list-disc">
                {movie.actors.sort().map((actor: string, index: number) => (
                    <li key={index}>{actor}</li>
                ))}
            </ul>
            <button onClick={handleEdit} className="border">
                Edit
            </button>
            <button onClick={handleDelete} className="border">
                Delete
            </button>
        </div>
    );
}
