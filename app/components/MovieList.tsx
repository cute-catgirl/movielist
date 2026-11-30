"use client"
import { useState } from "react";
import { Movie } from "@/app/types";
import MovieCard from "@/app/components/MovieCard";
import AddMovieForm from "@/app/components/AddMovieForm";
import EditMovieForm from "@/app/components/EditMovieForm";


interface MovieListProps {
    movies: Movie[];
};
export default function MovieList({movies}: MovieListProps) {
    const [editId, setEditId] = useState(Number);

    const handleSetAdd = () => {
        setEditId(-2);
    };
    const handleStopEditing = () => {
        setEditId(-1);
    };

    return (
        <div>
            <AddMovieForm 
                onFinish={handleStopEditing}
            />
            {/* <AddMovieForm /> */}
            <div className="flex gap-2 flex-col">
                {movies?.map((movie: Movie) => {
                    if (movie.id === editId) {
                        return (
                            <EditMovieForm 
                                key={movie.id}
                                movie={movie}
                                onFinish={handleStopEditing}
                            />
                        )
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
    )
};