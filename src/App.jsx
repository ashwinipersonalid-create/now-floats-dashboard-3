import React from "react";
import { Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";


import Dashboard from "./components/Dashboard";
import BookingSetup from "./components/BookingSetup";
import LatestUpdates from "./components/LatestUpdates";

const App = () => {
  return (
    <>
      <Navbar />
      

      <Routes>
     
       
        <Route path="/booking-setup" element={<BookingSetup />}></Route> 
        
          <Route path="/latest-updates" element={<LatestUpdates />}></Route> 

        <Route path="/dashboard" element={<Dashboard />}></Route>
        
      
      </Routes>
    </>
  );
};
export default App;
