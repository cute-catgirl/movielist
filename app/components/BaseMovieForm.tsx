"use client"
import { useState } from "react";
import { Movie } from "@/app/types";

// component to create the core form used for adding or editing a movie
interface BaseMovieFormProps {
    movie: Movie;
    confirmLabel: string;
    onConfirm: (
        title: string,
        releaseYear: string,
        actors: string[],
    ) => void;
    onCancel: () => void;
};
export default function BaseMovieForm({movie, confirmLabel, onConfirm, onCancel}: BaseMovieFormProps) {
    // create useStates
    const [title, setTitle] = useState(movie.title);
    const [releaseYear, setReleaseYear] = useState(movie.release_year);
    const [actors, setActors] = useState(movie.actors);

    // input element changes handlers
    const handleTitleChange = (
        event: React.ChangeEvent<HTMLInputElement>
    ) => {
        setTitle(event.target.value);
    };
    const handleReleaseYearChange = (
        event: React.ChangeEvent<HTMLInputElement>
    ) => {
        setReleaseYear(event.target.value);
    };
    const handleActorsChange = (
        event: React.ChangeEvent<HTMLInputElement>,
        targetIndex: number,
    ) => {
        setActors(actors.map((actor: string, index: number) => {
            if (index === targetIndex) {
                return event.target.value;
            };
            return actor;
        }));
    };

    // remove actor button handler
    const handleRemoveActor = (targetIndex: number) => {
        // goes through the list, filtering so the setActors is given actors without the actor at the given index
        setActors(actors.filter((actor: string, index: number) => index != targetIndex));
    };

    // add actor button handler
    const handleAddActor = () => {
        setActors([...actors, ""]);
    };

    // handles reseting all values in the form
    const handleReset = () => {
        setTitle(movie.title);
        setReleaseYear(movie.release_year);
        setActors(movie.actors);
    };
    
    // confirm button handler
    const handleConfirm = () => {
        // does nothing if any of the fields are empty
        if (title === "" || releaseYear === "" || actors.length === 0) {
            return;
        };
        // pass the values to the given onConfirm function
        onConfirm(title, releaseYear, actors
);
        // reset the add card
        handleReset();
    };

    // cancel button handler
    const handleCancel = () => {
        // reset the form
        handleReset();
        // run the given onConfirm function
        onCancel();
    };

    return (
        <div className="flex flex-col border p-2 bg-slate-50">
            {/* title input */}
            <div>  
                <label>
                    Movie Title
                </label>
                <input 
                    type="text"
                    value={title}
                    onChange={handleTitleChange}
                    className="border"
                />
            </div>
            {/* release year input */}
            <div>  
                <label>
                    Release Year
                </label>
                <input 
                    type="text"
                    value={releaseYear}
                    onChange={handleReleaseYearChange}
                    className="border"
                />
            </div>
            {/* list of actors */}
            <div>
                <p>Actors:</p>
                {actors.map((actor: string, index: number) => (
                    <div 
                        key={index}
                        className="flex flex-row"
                    >
                        <label>
                            {String(index)}
                        </label>
                        <input 
                            type="text"
                            value={actor}
                            onChange={(event) => (handleActorsChange(event, index))}
                            className="border"
                        />
                        <button 
                            onClick={() => (handleRemoveActor(index))}
                            className="border"
                        >
                            Remove Actor
                        </button>
                    </div>
                ))}
            <button
                onClick={handleAddActor}
                className="border"
            >
                Add New Actor
            </button>
            </div>
            {/* confirm and cancel buttons */}
            <div> 
                <button
                    onClick={handleConfirm}
                    className="border"
                >
                    {confirmLabel}
                </button>
                <button
                    onClick={handleCancel}
                    className="border"
                >
                    Cancel
                </button>
            </div>
        </div>
    )
};