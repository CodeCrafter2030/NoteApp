import React from "react";
import "../components/Navbar.css";
import { Link } from "react-router-dom";

function Navbar() {
  return (
    <>
      <div className='navbar'>
      <Link to="/home"><span>Create Notes</span></Link>
      <Link to="/notes"><span to="/home">Notes</span></Link>
      <Link to="/"><span to="/home">Home</span></Link>
      <Link to="/contact"><span>Contact Us</span></Link>
    </div>
    </>
  );
}

export default Navbar;
