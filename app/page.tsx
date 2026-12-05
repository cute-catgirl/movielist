// page.tsx
// November 26 2026
// The main page of our app! Fetches all of the movies from the database, and displays them
// in a movieList, alongside a header and footer.
import { createClient } from "@/utils/supabase/server";
import MovieList from "@/app/components/MovieList";
import { Movie } from "@/app/types";
import { Film } from "lucide-react";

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
            <header className="flex p-2 border-b border-b-gray-300 grow-0 shrink-0 gap-2 text-center items-center">
                <Film className="text-purple-600" />
                <h1 className="font-medium text-xl">Movie Database Manager</h1>
            </header>
            <main className="m-2 flex-1">
                <MovieList movies={movies as Movie[]} />
            </main>
            <footer className="flex justify-between p-2 border-t border-t-gray-300 grow-0 shrink-0">
                <h1 className="text-gray-700">
                    © Internet Movies Rental Company 2026
                </h1>
                <h1 className="text-gray-700">
                    <a
                        href="mailto:imrc@example.com"
                        className="hover:underline hover:text-blue-600 text-blue-500 transition-all"
                    >
                        imrc@example.com
                    </a>
                </h1>
            </footer>
        </div>
    );
}
