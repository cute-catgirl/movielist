import { createClient } from "@/utils/supabase/server";
import MovieList from "@/app/components/MovieList";
import { Movie } from "@/app/types";

export default async function Page() {
    // Supabase client
    const supabase = await createClient();

    // Get all movies from the database
    const { data: movies } = await supabase
        .from("movies")
        .select()
        .order("id", { ascending: false });

    return (
        <div className="m-2">
            <MovieList movies={movies as Movie[]} />
        </div>
    );
}
