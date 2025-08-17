import axios from "axios";
import { useEffect,useState } from "react";
import { NavLink } from "react-router-dom";
const Sports =() =>{
    let [sports,setSports]= useState([])
    useEffect(()=>{
        axios.get("http://localhost:3000/sports")
        .then((res)=>{
            console.log(res.data)
            setSports(res.data)
            
        })
    },[])
    
    return(
        <div className="movie-wrapper">
            <h1>Sports</h1>
        {
            sports.map((sport)=>{
                console.log(sport);
                return(
                    <aside className="movieDetails">
                    <div>
                        <h2 className="title" >{sport.title}</h2>
                        <p className="genre">{sport.team}</p>
                        <img className="image" src={sport.img} height={200} width={200} alt="" />
                        <NavLink className="details" to={`/details/sports/${sport.id}`}>View Details</NavLink>
                    </div>
                    </aside>
                )
            })
        }
        </div>

    )
}
export default Sports;