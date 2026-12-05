// BaseMovieForm.tsx
// November 29 2026
// The base form used for adding and editing movies. Takes in an existing movie to populate its inputs
// as well as a label for the confirm button. onConfirm is run when the user presses confirm, and onCancel
// is run when the user presses cancel. Gets randomly generated placeholder values from moviegen.ts
"use client";
import { useState } from "react";
import { Movie } from "@/app/types";
import { randomActor, randomTitle, randomYear } from "../lib/moviegen";
import { Plus } from "lucide-react";

// component to create the core form used for adding or editing a movie
interface BaseMovieFormProps {
    movie: Movie;
    confirmLabel: string;
    onConfirm: (title: string, releaseYear: string, actors: string[]) => void;
    onCancel: () => void;
}
export default function BaseMovieForm({
    movie,
    confirmLabel,
    onConfirm,
    onCancel,
}: BaseMovieFormProps) {
    // create useStates
    const [title, setTitle] = useState(movie.title);
    const [releaseYear, setReleaseYear] = useState(movie.release_year);
    const [actors, setActors] = useState(movie.actors);
    const [errorMessages, setErrorMessages] = useState<string[]>([]);
    const [titlePlaceholder] = useState(randomTitle());
    const [yearPlaceholder] = useState(randomYear());
    const [actorPlaceholders, setActorPlaceholders] = useState([randomActor()]);

    // input element changes handlers
    const handleTitleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        setTitle(event.target.value);
    };
    const handleReleaseYearChange = (
        event: React.ChangeEvent<HTMLInputElement>,
    ) => {
        setReleaseYear(event.target.value);
    };
    const handleActorsChange = (
        event: React.ChangeEvent<HTMLInputElement>,
        targetIndex: number,
    ) => {
        setActors(
            actors.map((actor: string, index: number) => {
                if (index === targetIndex) {
                    return event.target.value;
                }
                return actor;
            }),
        );
    };

    // remove actor button handler
    const handleRemoveActor = (targetIndex: number) => {
        setActorPlaceholders(
            actorPlaceholders.filter(
                (placeholder: string, index: number) => index != targetIndex,
            ),
        );
        // goes through the list, filtering so the setActors is given actors without the actor at the given index
        setActors(
            actors.filter(
                (actor: string, index: number) => index != targetIndex,
            ),
        );
    };

    // add actor button handler
    const handleAddActor = () => {
        setActorPlaceholders([...actorPlaceholders, randomActor()]);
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
        const errorMessages: string[] = [];
        // does nothing if title or releaseYear are empty
        if (title == "") {
            errorMessages.push("Title cannot be empty!");
        }
        if (releaseYear == "") {
            errorMessages.push("Release year cannot be empty!");
        } else if (!releaseYear.match(/\d{4}/)) {
            errorMessages.push("Release year must be a valid year!");
        }

        if (errorMessages.length == 0) {
            // pass the values to the given onConfirm function
            onConfirm(
                title,
                releaseYear,
                actors.filter((actor) => actor != ""),
            );
            // reset the add card
            handleReset();
        } else {
            setErrorMessages(errorMessages);
        }
    };

    // cancel button handler
    const handleCancel = () => {
        // reset the form
        handleReset();
        // run the given onConfirm function
        onCancel();
    };

    return (
        <div className="border border-slate-500 p-2 bg-slate-50 rounded-xl">
            {/* title input */}
            <div className="flex w-full gap-2 my-2">
                <label className="w-1/3 self-center">Movie Title</label>
                <input
                    type="text"
                    value={title}
                    onChange={handleTitleChange}
                    placeholder={titlePlaceholder}
                    className="w-full border border-slate-400 bg-slate-100 hover:bg-slate-50 rounded-xl px-2 py-1 transition-all"
                />
            </div>
            {/* release year input */}
            <div className="flex w-full gap-2 my-2">
                <label className="w-1/3 self-center">Release Year</label>
                <input
                    type="text"
                    value={releaseYear}
                    onChange={handleReleaseYearChange}
                    placeholder={yearPlaceholder}
                    className="w-full border border-slate-400 bg-slate-100 hover:bg-slate-50 rounded-xl px-2 py-1 transition-all"
                />
            </div>
            {/* list of actors */}
            <div className="mt-4">
                <div className="flex justify-between">
                    <p>Actors:</p>
                    <button
                        onClick={handleAddActor}
                        className="bg-blue-600 hover:bg-blue-800 text-blue-50 font-medium rounded-xl px-2 py-1 transition-all"
                    >
                        Add New Actor
                    </button>
                </div>
                {actors.map((actor: string, index: number) => (
                    <div
                        key={index}
                        className="flex flex-row w-full gap-2 my-2"
                    >
                        <label className="w-2 self-center text-xs text-slate-500">
                            {String(index + 1)}
                        </label>
                        <input
                            type="text"
                            value={actor}
                            onChange={(event) =>
                                handleActorsChange(event, index)
                            }
                            placeholder={actorPlaceholders[index]}
                            className="w-full border border-slate-400 bg-slate-100 hover:bg-slate-50 rounded-xl px-2 py-1 transition-all"
                        />
                        <button
                            onClick={() => handleRemoveActor(index)}
                            className="shrink-0 whitespace-nowrap bg-rose-600 hover:bg-rose-800 text-rose-50 font-medium rounded-xl px-2 py-1 transition-all"
                        >
                            Remove Actor
                        </button>
                    </div>
                ))}
            </div>
            {/* confirm and cancel buttons */}
            <div className="flex w-full gap-2">
                <button
                    onClick={handleConfirm}
                    className="w-full bg-blue-600 text-blue-50 p-2 my-2 rounded-xl
                hover:bg-blue-800 font-medium transition-all flex justify-center items-center gap-2"
                >
                    {confirmLabel == "Add Movie" && <Plus />}
                    {confirmLabel}
                </button>
                <button
                    onClick={handleCancel}
                    className="w-full border border-blue-600 hover:border-blue-800 text-blue-600 hover:text-blue-800 hover:bg-blue-100 rounded-xl p-2 my-2 font-medium transition-all"
                >
                    Cancel
                </button>
            </div>
            {/* error messages */}
            {errorMessages &&
                errorMessages.map((message, i) => (
                    <p className="text-red-600" key={"error-" + i}>
                        {message}
                    </p>
                ))}
        </div>
    );
}
