import React from "react";
import { Link } from "react-router-dom";

const Navbar = () => {
  const token = localStorage.getItem("token"); // Check if user is logged in

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("cart");
    window.location.href = "/login";
  };

  return (
    <nav style={{
      display: "flex",
      justifyContent: "space-between",
      padding: "10px 20px",
      background: "#333",
      color: "#fff",
      alignItems: "center"
    }}>
      <div>
        <Link to="/" style={{ color: "#fff", textDecoration: "none", fontWeight: "bold" }}>
          E-Commerce
        </Link>
      </div>
      <div>
        {token ? (
          <>
            <Link to="/items" style={{ color: "#fff", marginRight: "15px" }}>Items</Link>
            <Link to="/cart" style={{ color: "#fff", marginRight: "15px" }}>Cart</Link>
            <button onClick={handleLogout} style={{ cursor: "pointer" }}>Logout</button>
          </>
        ) : (
          <>
            <Link to="/login" style={{ color: "#fff", marginRight: "15px" }}>Login</Link>
            <Link to="/signup" style={{ color: "#fff" }}>Signup</Link>
          </>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
