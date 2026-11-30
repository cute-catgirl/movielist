import { createClient } from "@/utils/supabase/server";
import { Movie } from "@/app/types";
import MovieCard from "@/app/components/MovieCard";
import { AddMovieButtonExample } from "@/app/components/AddMovieButtonExample";
import { DeleteAllMoviesButton } from "@/app/components/DeleteAllMoviesButton";
import AddMovieForm from "@/app/components/AddMovieForm";

export default async function Page() {
  // Supabase client
  const supabase = await createClient();

  // Get all movies from the database
  const { data: movies } = await supabase.from("movies").select();

  return (
    <div className="m-2">
      {/* TODO: Replace this with a proper form for adding movies with user-provided information */}
      <div className="flex gap-2 pb-2">
      <AddMovieButtonExample></AddMovieButtonExample>
      <DeleteAllMoviesButton></DeleteAllMoviesButton>
      </div>
      <AddMovieForm />
      <div className="flex gap-2 flex-col">
        {movies?.toReversed().map((movie: Movie) => (
          <MovieCard movie={movie} key={movie.id} />
        ))}
      </div>
    </div>
  )
};