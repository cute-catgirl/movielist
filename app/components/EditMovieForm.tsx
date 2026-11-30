"use client"
import { updateMovie } from "@/app/actions";
import BaseMovieForm from "@/app/components/BaseMovieForm";
import { Movie } from "@/app/types";

// component for editing a movie
interface EditMovieFormProps {
    movie: Movie;
    onFinish: () => void;
};
export default function EditMovieForm({ movie, onFinish }: EditMovieFormProps) {
    const onEdit = (title:string, releaseYear:string, actors:string[]) => {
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
    )
};