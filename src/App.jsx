import React from "react";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Layout from "./Layout";
import Homepage from "./componentPages/Homepage";
import Movies from "./componentPages/Movies";
import Sports from "./componentPages/Sports";
import Details from "./componentPages/Details";
import Bookings from "./componentPages/Booking";
import Bookinglist from "./componentPages/BookingList";
import ErrorPage from "./componentPages/ErrorPage";
import"./index.css";

const App = ()=>{
    let router = createBrowserRouter([
        {
            path:'/',
            element:<Layout/>,

            children:[
                {
                    path:'/',
                    element:<Homepage/>
                },
                {
                    path:'/sports',
                    element:<Sports/>
                },
                {
                    path:'/movies',
                    element:<Movies/>
                },
                {
                    path:'/details/:type/:id',
                    element:<Details/>
                },
                {
                    path:'/booking/:type/:id',
                    element:<Bookings/>
                },
                {
                    path:'/bookinglist',
                    element:<Bookinglist/>
                },
                {
                    path:'/errorpage',
                    element:<ErrorPage/>
                }
            ]

        
        }
    ])
    return(
        <div>
        <RouterProvider router={router}></RouterProvider>
        
        </div>
    )
}
export default App;