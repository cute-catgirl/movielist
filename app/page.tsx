import { AddMovieButtonExample } from "@/app/components/AddMovieButtonExample";
import { DeleteAllMoviesButton } from "@/app/components/DeleteAllMoviesButton";
import AddMovieForm from "@/app/components/AddMovieForm";
import MovieList from "@/app/components/MovieList";

export default function Page() {
  return (
    <div className="m-2">
      {/* TODO: Replace this with a proper form for adding movies with user-provided information */}
      <div className="flex gap-2 pb-2">
      <AddMovieButtonExample></AddMovieButtonExample>
      <DeleteAllMoviesButton></DeleteAllMoviesButton>
      </div>
      <AddMovieForm />
      <MovieList />
    </div>
  )
};