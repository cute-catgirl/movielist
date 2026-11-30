"use client";
import { addMovie } from "@/app/actions";
import BaseMovieForm from "@/app/components/BaseMovieForm";
import { Movie } from "@/app/types";

// component for adding a movie
interface AddMovieProps {
    onFinish: () => void;
}
export default function AddMovieForm({ onFinish }: AddMovieProps) {
    // create an empty movie
    const movie: Movie = {
        id: 0,
        title: "",
        release_year: "",
        actors: [""],
    };

    // adds a movie to the database
    const onAdd = (title: string, releaseYear: string, actors: string[]) => {
        addMovie(title, releaseYear, actors);
        onFinish();
    };

    return (
        <BaseMovieForm
            movie={movie}
            confirmLabel="Add Movie"
            onConfirm={onAdd}
            onCancel={onFinish}
        />
    );
}
