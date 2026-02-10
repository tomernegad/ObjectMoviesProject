import { Link } from "react-router-dom"
import './MovieCard.css'

export default function MovieCard({movie})
{
    return(
        <Link to={`movies/${movie.id}`} className="movie">
            <h2>{movie.title}</h2>
            <img src={movie.image} alt={movie.title} />
        </Link>
    )
}