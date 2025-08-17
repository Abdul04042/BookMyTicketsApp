import axios from "axios";
import React, { useEffect, useState } from "react";
import { NavLink, useParams } from "react-router-dom";
const  Details=() =>{
    let [details,setDetails] = useState([null]);
    let{id,type}=useParams()

    useEffect(() =>{
        axios.get(`http://localhost:3000/${type}/${id}`)
        .then((res)=>{
            console.log(res);
            setDetails(res.data);
            
        })
    },[id,type]);

    if(!details) return <h1>Loading...</h1>
    
    return(
        <div className="">
            <h1>Details</h1>
            <h2>{details.title}</h2>
            <img src={details.img} height={200} width={200} alt="" />
            <p>Available Seats {details.seats}</p>
            <button>Book Tickets</button>
            <NavLink to={`/booking/${type}/${id}`}>Book Tickets</NavLink>
        </div>

    );
};
export default Details;