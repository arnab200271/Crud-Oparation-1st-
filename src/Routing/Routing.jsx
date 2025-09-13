import React from "react";
import { Routes, Route, BrowserRouter as Router } from "react-router-dom";
import Register from "../Components/Register";
import Login from "../Components/Login";
import Logout from "../Components/Logout";
import Header from "../Layout/Header";
const Routing = () => {
  return (
    <div>
      <Router>
        <Header></Header>
        <Routes>
          <Route path="/" element ={<Register/>} />
          <Route path="/login" element ={<Login/>} />
          <Route path="/logout" element ={<Logout/>} />
          </Routes>
      </Router>
    </div>
  );
};

export default Routing;
