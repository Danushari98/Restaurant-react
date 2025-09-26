import React from "react";
import "./Style.css";

export default function Navbar() {
  return (
    <nav className="navbar">
      <div className="nav-logo">🍽Gourmet Haven</div>
      <ul className="nav-links">
        <li><a href="#about">About</a></li>
        <li><a href="#menu">Menu</a></li>
        <li><a href="#gallery">Gallery</a></li>
        <li><a href="#testimonials">Testimonials</a></li>
        <li><a href="#book-table">Book Table</a></li>
        <li><a href="#contact">Contact</a></li>
      </ul>
    </nav>
  );
}
