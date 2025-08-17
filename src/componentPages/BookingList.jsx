import axios from "axios";
import React, { useEffect, useState } from "react";
import { ToastContainer } from "react-toastify";
const Bookinglist=() =>{
    let [bookinglist, setBookingList]= useState([])

    useEffect(()=>{
        axios.get("http://localhost:3000/booking")
        .then((res)=>{
            console.log(res);
            setBookingList(res.data)
        })
    },[])

    let handleCancelTickets = (bookingId)=>{
            axios.delete(`http://localhost:3000/booking/${bookingId}`)
            .then((res)=>{
                console.log((res));
                toast.success(" Tickets Cancelled Sucessfully")
                
            })

        }
    return(
        <div>
            <ToastContainer/>
            <h1>Booking List</h1>
            {
                bookinglist.map((tickets)=>{
                    console.log(tickets);
                    return(
                        <div>
                            <h1>{tickets.name}</h1>
                            <p>Phone No:{tickets.phone}</p>
                            <p>No of Seats: {tickets.seats}</p>
                            <button onClick={()=>{handleCancelTickets(tickets.id)}}>Cancel Ticket</button>
                        </div>
                    )
                    
                })
            }
        </div>

    )
}
export default Bookinglist