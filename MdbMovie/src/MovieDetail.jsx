import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom"
import { getMovie } from "./service/FetchMovie";

export default function MovieDetail()
{
    const {id} = useParams();
    const [movie,setMovie] = useState(null);

    useEffect(()=>{
        getMovie(id).then((movieData) => {
            console.log("Movie data:", movieData);
            setMovie(movieData)})
    },[id]);

    if(!movie)
    {
        return <div>Loading</div>
    }

    return (
         <div className="detail-container">
            <Link to="/">Back to Movies</Link>
            <div className="detail-content">
            <h1>{movie.title}</h1>
            <img src={movie.image} alt={movie.title} className="detial-img" />
            <p>{movie.genre}</p>
            <p>date: {movie.date}</p>
            <p>Rating: {movie.rating}</p>
            </div>
           
        </div>
    )
}