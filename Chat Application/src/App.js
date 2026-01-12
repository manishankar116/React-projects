import { BrowserRouter, Routes, Route } from "react-router-dom";
import "./App.css";
import React from "react";
import SignUp from "./Components/SignUp";
import Login from "./Components/Login";
import { Toaster } from "react-hot-toast";
import Home from "./Components/Home";

function App() {



  return (
    <div>
      <Toaster />
      <BrowserRouter>
        <Routes>
          <Route path="/signup" element={<SignUp />}/>
          <Route path="/signin" element={<Login />}/>
          <Route path="/" element={<Home />}/>

        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;