import { createClient } from "@/utils/supabase/server";
import { AddMovieButtonExample } from "@/app/components/AddMovieButtonExample";
import { DeleteAllMoviesButton } from "@/app/components/DeleteAllMoviesButton";
import MovieList from "@/app/components/MovieList";
import { Movie } from "@/app/types";

export default async function Page() {
  // Supabase client
  const supabase = await createClient();

  // Get all movies from the database
  const { data: movies } = await supabase.from("movies")
  .select()
  .order(
    'id', { ascending: false }
  )

  return (
    <div className="m-2">
      {/* TODO: Replace this with a proper form for adding movies with user-provided information */}
      <div className="flex gap-2 pb-2">
        <AddMovieButtonExample></AddMovieButtonExample>
        <DeleteAllMoviesButton></DeleteAllMoviesButton>
      </div>
      <MovieList movies={movies as Movie[]} />
    </div>
  );
}
