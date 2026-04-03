import { Route, Routes } from "react-router-dom/dist";
import "./App.css";
import Navbar from "./Components/Navbar";
import Home from "./pages/Home";
import { useState } from "react";
import Signup from "./pages/Signup";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import PrivateRoute from "./Components/PrivateRoute"

function App() {
  const [isLoggedIn ,setLoggedIn] =useState(false);
  return (
    <div className="w-screen h-screen bg-richblack-900  flex flex-col">
     <Navbar isLoggedIn={isLoggedIn} setLoggedIn={setLoggedIn}/>
     <Routes>
        <Route path="/" element={<Home/>}/>
        <Route path="/login" element={<Login setIsLoggedIn={setLoggedIn}/>}/>
        <Route path="/signup" element={<Signup setIsLoggedIn={setLoggedIn}/>}/>
        <Route path="/dashboard" element={
          <PrivateRoute isLoggedIn={isLoggedIn}>

            <Dashboard/>
          </PrivateRoute>

          }/>
     </Routes>
      
    </div>
  );
}

export default App;
