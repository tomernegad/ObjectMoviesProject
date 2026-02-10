import { useEffect } from "react";
import { getMovies } from "./service/FetchMovie";
import {BrowserRouter,Routes,Route} from 'react-router-dom';
import Home from "./Home";
import MovieDetail from "./MovieDetail";
function App() {

  useEffect(()=>{
  getMovies().then(data => console.log("getmovies result:",data)).catch(err => console.error("error:",err));
  },[])

  return (
    <BrowserRouter>
      <div className="App">
        <Routes>
          <Route path="/" element={<Home/>} />
          <Route path="/movies/:id" element={<MovieDetail/>} />
        </Routes>
      </div>
    </BrowserRouter>
  )
}


export default App
