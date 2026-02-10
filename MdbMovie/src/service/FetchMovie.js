export const getMovies = async ()=> {
    try{
        const response = await fetch("https://api.jsonbin.io/v3/qs/698afedaae596e708f1f9672");
        const data = await response.json();
        const movies = Object.values(data.record).map((movie) => ({
            id:movie.id,
            title:movie.title,
            date:movie.date,
            rating:movie.rating,
            genre:movie.genre,
            image:movie.image
        }));
        return movies;
    }
    catch(err){
        console.error("error:",err);
    }
}

export const getMovie = async (id)=> {
    try{
        const response = await fetch("https://api.jsonbin.io/v3/qs/698afedaae596e708f1f9672");
        const data = await response.json();
        const movie = Object.values(data.record).find((movie)=> (movie.id === parseInt(id)));
        return movie;
    }
    catch(err){
        console.error("error:",err);
    }
}

const data = await getMovie(1);
console.log(data);