import React from "react";
import { NavLink } from "react-router-dom";
 const Navbar = () =>{
    return(

        <nav className="navbarcontainer">
            <aside className="logoblock">
            <h1 className="header">BookMyTickets</h1>
            </aside>
            <aside className="menuItems">
                <NavLink to={"/"}>HomePage</NavLink>
                <NavLink to={"/movies"}>Movies</NavLink>
                <NavLink to={"/sports"}>Sports</NavLink>
                <NavLink to={"/bookinglist"}>My Bookings</NavLink>
             </aside>
        </nav>
    )
 }
 export default Navbar;