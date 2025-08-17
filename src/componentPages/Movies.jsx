import axios from "axios";
import React, { useEffect, useState } from "react";
import { NavLink } from "react-router-dom";

    const Movies = () =>{
       let[movies, setMovies]= useState([])
        useEffect(()=>{
            axios.get("http://localhost:3000/movies")
            .then((res)=>{
                console.log(res.data)
                setMovies(res.data)
                
            })

        },  [] )     
    return(
        <div className="movie-wrapper">
            <h1>Movies</h1>
        {
                movies.map((movie)=>{
                console.log(movie);
                return(
                    <aside className="movieDetails">
                    <div className="moviepage">
                        <h2 className="title">{movie.title}</h2>
                        <p className="genre">{movie.genre}</p>
                        <img className="image" src={movie.img} height={200} width={200} alt="" />
                        <NavLink  className="details" to={`/details/movies/${movie.id}`}>View Details</NavLink>
                    </div>
                    </aside>
                )
                
            })
        }
        </div>

    )
}

export default Movies;