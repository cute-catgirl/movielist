// MovieList.tsx
// November 29 2026
// Displays movies as a list of cards, and includes AddMovieForm and EditMovieForm to
// add and update movies. editId is used to track what is currently being edited, with -1 being
// no movie and -2 being adding a new one.
"use client";
import { useState } from "react";
import { Movie } from "@/app/types";
import MovieCard from "@/app/components/MovieCard";
import AddMovieForm from "@/app/components/AddMovieForm";
import EditMovieForm from "@/app/components/EditMovieForm";
import { Plus } from "lucide-react";

interface MovieListProps {
    movies: Movie[];
}
export default function MovieList({ movies }: MovieListProps) {
    const [editId, setEditId] = useState(Number);

    const handleSetAdd = () => {
        setEditId(-2);
    };

    const handleStopEditing = () => {
        setEditId(-1);
    };

    return (
        <div className="mx-auto w-1/2">
            {editId == -2 ? (
                <div className="my-2">
                    <AddMovieForm onFinish={handleStopEditing} />
                </div>
            ) : (
                <button
                    onClick={handleSetAdd}
                    className="w-full bg-blue-600 text-blue-50 p-2 my-2 rounded-xl
                hover:bg-blue-800 transition-all font-medium flex justify-center gap-2"
                >
                    <Plus />
                    Add Movie
                </button>
            )}
            <div className="flex gap-2 flex-col">
                {movies.length == 0 && (
                    <div className="flex justify-center items-center">
                        <p className="text-slate-500 text-xl">No movies yet</p>
                    </div>
                )}
                {movies?.map((movie: Movie) => {
                    if (movie.id === editId) {
                        return (
                            <EditMovieForm
                                key={movie.id}
                                movie={movie}
                                onFinish={handleStopEditing}
                            />
                        );
                    }
                    return (
                        <MovieCard
                            key={movie.id}
                            movie={movie}
                            onEdit={() => setEditId(movie.id)}
                        />
                    );
                })}
            </div>
        </div>
    );
}
