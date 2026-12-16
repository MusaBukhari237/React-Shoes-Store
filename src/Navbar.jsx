import React from "react";
import { Link } from "react-router-dom";
import "./App.css"

function Navbar() {
  return (
    <div className="navborder">
    <div className="navbar">
      <Link to="/" className="nav-menu">Home</Link>
      <Link to="/about" className="nav-menu">About</Link>
      <Link to="/product" className="nav-menu">Product</Link>
    </div>
    </div>
  );
};

export default Navbar;
