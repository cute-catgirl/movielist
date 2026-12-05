// MovieCard.tsx
// November 26, 2026
// A single card used in the list of movies. Takes in a movie and displays its title, release year, and actors.
// Also lets the user edit and delete the movie, via onEdit and handleDelete respectively.
"use client";
// import { useState } from "react";
import { Movie } from "@/app/types";
import { deleteMovie } from "@/app/actions";
import { Edit, Trash } from "lucide-react";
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
        <div className="border border-slate-500 p-2 bg-slate-50 rounded-xl">
            <div className="flex items-baseline gap-2">
                <h1 className="text-3xl font-medium">{movie.title}</h1>
                <p className="text-slate-500">{movie.release_year}</p>
            </div>
            <div className="flex items-baseline gap-2">
                {movie.actors.length > 0 ? (
                    <>
                        <h2 className="text-lg font-semibold">Actors</h2>
                        <p className="flex items-baseline text-slate-500">
                            {movie.actors.join(" · ")}
                        </p>
                    </>
                ) : (
                    <p className="text-lg font-semibold">No actors</p>
                )}
            </div>
            <div className="flex w-full gap-2">
                <button
                    onClick={handleEdit}
                    className="flex-1 bg-yellow-500 text-orange-50 p-2 my-2 rounded-xl
                hover:bg-yellow-600 font-medium transition-all flex gap-2 justify-center items-center"
                >
                    <Edit />
                    Edit
                </button>
                <button
                    onClick={handleDelete}
                    className="flex-1 bg-rose-600 text-rose-50 p-2 my-2 rounded-xl
                hover:bg-rose-800 font-medium transition-all flex gap-2 justify-center items-center"
                >
                    <Trash />
                    Delete
                </button>
            </div>
        </div>
    );
}
