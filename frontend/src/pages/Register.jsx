import React, { useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";

import "../styles/Auth.css";

function Register() {
const navigate = useNavigate();

const [name, setName] = useState("");
const [email, setEmail] = useState("");
const [password, setPassword] = useState("");
const [confirmPassword, setConfirmPassword] = useState("");
const [loading, setLoading] = useState(false);

const handleRegister = async (e) => {
    e.preventDefault();

    if (!name || !email || !password || !confirmPassword) {
    toast.warning("Please complete all fields.");
    return;
    }

    if (password.length < 8) {
    toast.warning("Password must contain at least 8 characters.");
    return;
    }

    if (password !== confirmPassword) {
    toast.error("Passwords do not match.");
    return;
    }

    try {
    setLoading(true);

    await axios.post(
        "http://127.0.0.1:8000/register",
        {
        name: name,
        email: email,
        password: password
        }
    );

    toast.success("Account created successfully! Please sign in.");

    navigate("/login");

    } catch (error) {
    console.error("Registration Error:", error);

    const message =
        error.response?.data?.detail ||
        "Unable to create account.";

    toast.error(message);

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

        <h1>Create Account</h1>

        <p className="auth-subtitle">
        Join ScamShield AI and protect your calls
        </p>

        <form onSubmit={handleRegister}>

        <div className="auth-field">
            <label>Full Name</label>

            <input
            type="text"
            placeholder="Enter your name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            autoComplete="name"
            />
        </div>

        <div className="auth-field">
            <label>Email Address</label>

            <input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            autoComplete="email"
            />
        </div>

        <div className="auth-field">
            <label>Password</label>

            <input
            type="password"
            placeholder="Minimum 8 characters"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            autoComplete="new-password"
            />
        </div>

        <div className="auth-field">
            <label>Confirm Password</label>

            <input
            type="password"
            placeholder="Enter password again"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            autoComplete="new-password"
            />
        </div>

        <button
            type="submit"
            className="auth-button"
            disabled={loading}
        >
            {loading ? "Creating Account..." : "Create Account"}
        </button>

        </form>

        <p className="auth-switch">
        Already have an account?{" "}
        <span onClick={() => navigate("/login")}>
            Sign In
        </span>
        </p>

    </div>

    </div>
);
}

export default Register;