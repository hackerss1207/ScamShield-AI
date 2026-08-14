import React, { useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { ToastContainer, toast } from "react-toastify";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import Analyze from "./pages/Analyze";
import About from "./pages/About";
import History from "./pages/History";
import Login from "./pages/Login";
import Register from "./pages/Register";
import ProtectedRoute from "./components/ProtectedRoute";
import Report from "./pages/Report";

import { uploadAudio } from "./services/api";

import "./styles/theme.css";
import "./styles/dashboard.css";
import "./styles/Animations.css";
import "react-toastify/dist/ReactToastify.css";

function App() {
  const [file, setFile] = useState(null);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

const uploadFile = async () => {
  if (!file) {
    toast.warning("Please select an audio file.");
    return;
  }

  try {
    setLoading(true);

    // Remove previous result while new analysis runs
    setResult(null);

    const data = await uploadAudio(file);

    setResult(data);

    toast.success("Analysis completed successfully!");

  } catch (error) {

    console.error("Upload Error:", error);

    // Get FastAPI error message
    const backendMessage =
      error.response?.data?.detail;

    if (backendMessage) {
      toast.error(backendMessage);
    } else if (error.code === "ERR_NETWORK") {
      toast.error(
        "Cannot connect to ScamShield server. Please check the backend."
      );
    } else {
      toast.error(
        "Something went wrong while analyzing the audio."
      );
    }

  } finally {
    setLoading(false);
  }
};

  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />

        <Route
  path="/analyze"
  element={
    <ProtectedRoute>
      <Analyze
        file={file}
        setFile={setFile}
        uploadFile={uploadFile}
        loading={loading}
        result={result}
      />
    </ProtectedRoute>
  }
/>

        <Route
  path="/history"
  element={
    <ProtectedRoute>
      <History />
    </ProtectedRoute>
  }
/>
        <Route path="/about" element={<About />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route
  path="/report/:id"
  element={
    <ProtectedRoute>
      <Report />
    </ProtectedRoute>
  }
/>
      </Routes>

      <Footer />

      <ToastContainer
        position="top-right"
        autoClose={3000}
        theme="dark"
      />
    </BrowserRouter>
  );
}

export default App;