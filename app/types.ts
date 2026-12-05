// types.ts
// November 26 2026
// Keeps track of all of the custom interfaces in our app. Right now we just have Movie, which contains
// an id, title, release year, and list of actors
export interface Movie {
    id: number;
    title: string;
    release_year: string;
    actors: string[];
};