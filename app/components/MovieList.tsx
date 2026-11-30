import { createClient } from "@/utils/supabase/server";
import { Movie } from "@/app/types";
import MovieCard from "@/app/components/MovieCard";


export default async function MovieList() {
      // Supabase client
      const supabase = await createClient();
    
      // Get all movies from the database
      const { data: movies } = await supabase.from("movies").select();

    return (
        <div className="flex gap-2 flex-col">
            {movies?.toReversed().map((movie: Movie) => (
                <MovieCard 
                movie={movie} 
                key={movie.id}
                />
            ))}
        </div>
    )
};