import React from "react";
import { Link } from "react-router-dom";
import "./Navbar.css";

export default function Navbar() {
  return (
    <nav className="nav-bar">
      <h2>User Managmet - Link IT PLUS</h2>
      <div className="nav-bar-container">
        <Link to="/" className="link-list">
          Users List
        </Link>
        <Link to="/add" className="link-list">
          Add Users
        </Link>
      </div>
    </nav>
  );
}
