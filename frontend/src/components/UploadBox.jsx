import React, { useRef, useState } from "react";
import { FaCloudUploadAlt } from "react-icons/fa";
import { toast } from "react-toastify";
import "../styles/UploadBox.css";

function UploadBox({ file, setFile, uploadFile, loading }) {
const inputRef = useRef(null);
const [dragging, setDragging] = useState(false);

  // 25 MB maximum
  const MAX_FILE_SIZE = 25 * 1024 * 1024;

const allowedExtensions = ["wav", "mp3", "m4a"];

const openFilePicker = () => {
    if (!loading) {
    inputRef.current.click();
    }
};

const validateFile = (selectedFile) => {
    if (!selectedFile) {
    return false;
    }

    const extension = selectedFile.name
    .split(".")
    .pop()
    .toLowerCase();

    if (!allowedExtensions.includes(extension)) {
    toast.error("Only WAV, MP3 and M4A audio files are supported.");
    return false;
    }

    if (selectedFile.size > MAX_FILE_SIZE) {
    toast.error("Audio file must be smaller than 25 MB.");
    return false;
    }

    return true;
};

const handleFile = (selectedFile) => {
    if (validateFile(selectedFile)) {
    setFile(selectedFile);
    toast.success("Audio file selected.");
    }
};

const handleFileChange = (event) => {
    const selectedFile = event.target.files[0];

    handleFile(selectedFile);

    // Allows selecting the same file again later
    event.target.value = "";
};

const handleDragOver = (event) => {
    event.preventDefault();
    setDragging(true);
};

const handleDragLeave = (event) => {
    event.preventDefault();
    setDragging(false);
};

const handleDrop = (event) => {
    event.preventDefault();
    setDragging(false);

    const selectedFile = event.dataTransfer.files[0];

    handleFile(selectedFile);
};

const removeFile = (event) => {
    event.stopPropagation();
    setFile(null);
};

return (
    <div className="upload-container">

    <h2>Upload Call Recording</h2>

    <div
        className={`upload-area ${dragging ? "dragging" : ""}`}
        onClick={openFilePicker}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
    >

        <FaCloudUploadAlt className="upload-icon" />

        <h3>
        {dragging
            ? "Drop Audio File Here"
            : "Drag & Drop Audio"}
        </h3>

        <p>Click anywhere to browse your files</p>

        <small>
        Supported formats: WAV • MP3 • M4A — Max 25 MB
        </small>

        <input
        ref={inputRef}
        type="file"
        accept=".wav,.mp3,.m4a,audio/wav,audio/mpeg,audio/mp4"
        hidden
        onChange={handleFileChange}
        />

    </div>

    {file && (
        <div className="selected-file">

        <span>
            📁 {file.name}
        </span>

        <button
            type="button"
            className="remove-file-btn"
            onClick={removeFile}
            disabled={loading}
        >
            ✕
        </button>

        </div>
    )}

    <button
        className="analyze-btn"
        onClick={uploadFile}
        disabled={loading || !file}
    >
        {loading ? "Analyzing..." : "Analyze Recording"}
    </button>

    </div>
);
}

export default UploadBox;