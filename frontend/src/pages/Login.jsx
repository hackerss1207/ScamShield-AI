import React, { useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";

import "../styles/Auth.css";

function Login() {
const navigate = useNavigate();

const [email, setEmail] = useState("");
const [password, setPassword] = useState("");
const [loading, setLoading] = useState(false);

const handleLogin = async (e) => {
    e.preventDefault();

    if (!email.trim() || !password) {
    toast.warning("Please enter email and password.");
    return;
    }

    try {
    setLoading(true);

    console.log("Sending login request...");

    const response = await axios.post(
        "http://127.0.0.1:8000/login",
        {
        email: email.trim(),
        password: password,
        }
    );

    console.log("Backend response:", response.data);

      // Make sure backend actually returned a token
    if (!response.data.access_token) {
        console.error("No access token received!");
        toast.error("Login failed: no token received.");
        return;
    }

      // Save JWT
    localStorage.setItem(
        "scamshield_token",
        response.data.access_token
    );

      // Save user
    localStorage.setItem(
        "scamshield_user",
        JSON.stringify(response.data.user)
    );

    console.log(
        "TOKEN SAVED:",
        localStorage.getItem("scamshield_token")
    );

    console.log(
        "USER SAVED:",
        localStorage.getItem("scamshield_user")
    );

      // Tell Navbar
    window.dispatchEvent(
        new Event("auth-change")
    );

    toast.success("Login successful!");

    navigate("/");

    } catch (error) {
    console.error("LOGIN ERROR:", error);

    if (error.response) {
        toast.error(
        error.response.data?.detail ||
        "Invalid email or password."
        );
    } else {
        toast.error(
        "Cannot connect to ScamShield backend."
        );
    }

    } finally {
    setLoading(false);
    }
};

return (
    <div className="auth-page">

    <div className="auth-card">

        <div className="auth-logo">
        🛡️
        </div>

        <h1>Welcome Back</h1>

        <p className="auth-subtitle">
        Sign in to your ScamShield AI account
        </p>

        <form onSubmit={handleLogin}>

        <div className="auth-field">

            <label>Email Address</label>

            <input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) =>
                setEmail(e.target.value)
            }
            autoComplete="email"
            />

        </div>

        <div className="auth-field">

            <label>Password</label>

            <input
            type="password"
            placeholder="Enter your password"
            value={password}
            onChange={(e) =>
                setPassword(e.target.value)
            }
            autoComplete="current-password"
            />

        </div>

        <button
            type="submit"
            className="auth-button"
            disabled={loading}
        >
            {loading
            ? "Signing In..."
            : "Sign In"}
        </button>

        </form>

        <p className="auth-switch">
        Don't have an account?{" "}

        <span
            onClick={() =>
            navigate("/register")
            }
        >
            Create Account
        </span>

        </p>

    </div>

    </div>
);
}

export default Login;