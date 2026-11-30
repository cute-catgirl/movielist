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
        <div>
            {editId == -2 ? (
                <AddMovieForm onFinish={handleStopEditing} />
            ) : (
                <button onClick={handleSetAdd} className="border">
                    Add Movie
                </button>
            )}
            {/* <AddMovieForm /> */}
            <div className="flex gap-2 flex-col">
                {movies.length == 0 && <p>No movies yet</p>}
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
