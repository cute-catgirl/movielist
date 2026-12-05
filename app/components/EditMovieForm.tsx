// EditMovieForm.tsx
// November 29 2026
// A form to edit an existing movie. Uses BaseMovieForm with an 'Update' label.
// Takes in an existing movie as a prop, which is used to populate BaseMovieForm's inputs.
// Runs onEdit on confirm, updating the movie in the database.
"use client";
import { updateMovie } from "@/app/actions";
import BaseMovieForm from "@/app/components/BaseMovieForm";
import { Movie } from "@/app/types";

// component for editing a movie
interface EditMovieFormProps {
    movie: Movie;
    onFinish: () => void;
}
export default function EditMovieForm({ movie, onFinish }: EditMovieFormProps) {
    const onEdit = (title: string, releaseYear: string, actors: string[]) => {
        updateMovie(movie.id, title, releaseYear, actors);
        onFinish();
    };

    return (
        <BaseMovieForm
            movie={movie}
            confirmLabel="Update"
            onConfirm={onEdit}
            onCancel={onFinish}
        />
    );
}
