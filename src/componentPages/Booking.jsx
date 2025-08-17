import axios from "axios";
import React,{useEffect, useState} from "react";
import { useNavigate, useParams } from "react-router-dom";
import { toast, ToastContainer,  } from "react-toastify";
const Bookings=() =>{

    let [booking, setBooking]= useState();
    let navigate = useNavigate()
    let [formData, setFormData]= useState({
        name:"",
        email:"",
        phone:"",
        seats:1
    })

    let {name, email, phone, seats} = formData
    let {id,type}= useParams()
    useEffect(()=>{
        axios.get(`http://localhost:3000/${type}/${id}`)
        .then((res)=>{
            console.log(res.data);
            setBooking(res.data)
            
        })
    },[])

    let handleChange = (e)=>{
        setFormData({...formData,[e.target.name]:e.target.value})
    }

    let handleSubmit = (e) => {
        e.preventDefault();
        axios.post(`http://localhost:3000/booking`, formData)
        .then((res)=>{
            console.log(res);
            toast.success("Tickets booked successfully")
            
            
            setTimeout(()=>{
                navigate('/')
            },5000)
        }).catch((err)=>{
            console.log(err);
            
        })

        
    }
    if (!booking) return <h1>Loading....</h1>;

    return(

        <div>
            
                <ToastContainer/>
                <h1>Booking Tickets for:{booking.title}</h1>
                <p>Available Seats :{booking.seats}</p>
                <form  onSubmit={handleSubmit}>
                <label htmlFor="name">Enter Your Username:</label>
                <input type="text" id="name" name="name"  value={name} onChange={handleChange} placeholder="Enter username"/>
                <br /><br />
                <label htmlFor="email">Enter your Email:</label>
                <input type="email"  id="email" name="email" value={email} onChange={handleChange } placeholder="Enter email"/>
                <br /><br />
                <label htmlFor="phone">Enter Your Phone No:</label>
                <input type="tel" name="phone" id="phone" value={phone} onChange={handleChange} placeholder="Enter PhoneNO"/>
                <br /><br />
                <label htmlFor="seats">Enter No of Seats</label>
                <input type="number" name="seats" id="seats" value={seats} onChange={handleChange} placeholder="Enter no Seats" />
                <br /><br />
                <button>Confirm Tickets</button>


</form>
        </div>
    )
}
export default Bookings;