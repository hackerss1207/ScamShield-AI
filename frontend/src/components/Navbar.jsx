import React, { useEffect, useState } from "react";
import { FaShieldAlt, FaUserCircle, FaSignOutAlt } from "react-icons/fa";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

import "../styles/Navbar.css";

function Navbar() {

const navigate = useNavigate();

const [user, setUser] = useState(null);

  // Check whether user is logged in
useEffect(() => {

const loadUser = () => {

    const savedUser =
    localStorage.getItem("scamshield_user");

    if (savedUser) {

    try {
        setUser(JSON.parse(savedUser));

    } catch (error) {

        console.error(
        "Invalid stored user:",
        error
        );

        localStorage.removeItem(
        "scamshield_user"
        );

        setUser(null);
    }

    } else {

    setUser(null);

    }
};


  // Load user when Navbar first starts
loadUser();


  // Listen for login/logout changes
window.addEventListener(
    "auth-change",
    loadUser
);


return () => {

    window.removeEventListener(
    "auth-change",
    loadUser
    );

};

}, []);


  // Logout
const handleLogout = () => {

    localStorage.removeItem("scamshield_token");
    localStorage.removeItem("scamshield_user");

    window.dispatchEvent(new Event("auth-change"));
    setUser(null);

    toast.success("Logged out successfully.");

    navigate("/login");
};


return (

    <nav className="navbar">

      {/* Logo */}

    <Link to="/" className="logo-link">

        <div className="logo">

        <FaShieldAlt className="logo-icon" />

        <div className="logo-text">

            <h2>ScamShield AI</h2>

            <p>AI Powered Scam Detection</p>

        </div>

        </div>

    </Link>


      {/* Navigation */}

    <div className="nav-links">

        <Link to="/">
        Home
        </Link>

        <Link to="/analyze">
        Analyze
        </Link>

        <Link to="/history">
        History
        </Link>

        <Link to="/about">
        About
        </Link>


        {/* Logged-in user */}

        {user ? (

        <div className="user-nav">

            <div className="user-name">

            <FaUserCircle />

            <span>
                {user.name}
            </span>

            </div>


            <button
            className="logout-btn"
            onClick={handleLogout}
            >

            <FaSignOutAlt />

            Logout

            </button>

        </div>

        ) : (

        <Link
            to="/login"
            className="login-btn"
        >
            Login
        </Link>

        )}

    </div>

    </nav>

);
}

export default Navbar;