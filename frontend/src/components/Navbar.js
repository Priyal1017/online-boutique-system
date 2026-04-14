import React from "react";
import { Link } from "react-router-dom";

function Navbar({ cartCount }) {
  return (
    <div className="navbar">

      <h2>Boutique Shop</h2>

      <div className="nav-links">
        <Link to="/">Home</Link>
        <Link to="/login">Login</Link>
        <Link to="/register">Register</Link>
        <Link to="/admin">Admin</Link>
        <Link to="/support">Support</Link>

        <Link to="/cart" className="cart">🛒 Cart: {cartCount}</Link>
      </div>

    </div>
  );
}

export default Navbar;