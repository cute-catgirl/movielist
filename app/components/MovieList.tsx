"use client";
import { useState } from "react";
import { Movie } from "@/app/types";
import MovieCard from "@/app/components/MovieCard";
import AddMovieForm from "@/app/components/AddMovieForm";
import EditMovieForm from "@/app/components/EditMovieForm";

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
                <button  onClick={handleSetAdd} className="w-full bg-blue-600 text-blue-50 p-2 my-2 rounded-xl
                hover:bg-blue-800">
                    Add Movie
                </button>
            )}
            {/* <AddMovieForm /> */}
            <div className="flex gap-2 flex-col">
                {movies.length == 0 && <p className="text-slate-500">No movies yet</p>}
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
