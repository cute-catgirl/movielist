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
        <div className="min-h-full flex flex-col flex-1">
            <header className="flex p-2 border-b border-b-gray-300 grow-0 shrink-0">
                <h1 className="font-medium text-xl">Movie List</h1>
            </header>
            <main className="m-2 flex-1">
                <MovieList movies={movies as Movie[]} />
            </main>
            <footer className="flex p-2 border-t border-t-gray-300 grow-0 shrink-0">
                <h1>Footer</h1>
            </footer>
        </div>
    );
}
