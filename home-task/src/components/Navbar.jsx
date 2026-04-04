import React from "react";

const Navbar = () => {
  return (
    <nav className="navbar">
      <div className="logo">
        <h2>ZOSIMA</h2>
      </div>
      <ul className="nav-links">
        <li>
          <a href="#home">Home</a>
        </li>
        <li>
          <a href="#features">Features</a>
        </li>
        <li>
          <a href="#testimonials">Reviews</a>
        </li>
      </ul>
      <button className="cta-btn" style={{ padding: "0.5rem 1.5rem" }}>
        Login
      </button>
    </nav>
  );
};

export default Navbar;