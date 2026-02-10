import { useEffect, useState } from "react"
import { getMovies } from "./service/FetchMovie";
import './Home.css';
import SearchBar from "./components/SearchBar";
import MovieCard from "./components/MovieCard";

export default function Home(){
     const [allMovies,setAllMovies] = useState([]);
    const [search,setSearch] = useState("");

    useEffect(()=>{
        getMovies().then(setAllMovies)
    })

    const filterMovies = allMovies.filter(movie =>
         movie.title.toLowerCase().includes(search.toLocaleLowerCase()))
         .sort((a,b)=> b.date.localeCompare(a.date));

    return <div>
        <SearchBar search = {search} setSearch = {setSearch} />
        <div className="movies">
               {filterMovies.map((movie) => {
              return(
              <MovieCard key={movie.id} movie={movie} />
                    )
                })}
        </div>
    </div>
}