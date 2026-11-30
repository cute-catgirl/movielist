"use client"
import { addMovie } from "@/app/actions";
import BaseMovieForm from "@/app/components/BaseMovieForm";

// component for adding a movie
export default function AddMovieForm() {
    const onAdd = (title:string, releaseYear:string, actors:string[]) => {
        addMovie(title, releaseYear, actors);
    };

    return (
        <BaseMovieForm 
            confirmLabel="Add Movie"
            onConfirm={onAdd}
            onCancel={() => {}}
        />
    )
};