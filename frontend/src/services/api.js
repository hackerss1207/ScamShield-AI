import axios from "axios";

const API = axios.create({
baseURL: "http://127.0.0.1:8000",
});

API.interceptors.request.use(
(config) => {
    const token = localStorage.getItem("scamshield_token");

    if (token) {
    config.headers = config.headers || {};
    config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
},
(error) => Promise.reject(error)
);


// Login
export const loginUser = async (email, password) => {
const response = await API.post("/login", {
    email: email.trim(),
    password,
});

return response.data;
};


// Register
export const registerUser = async (name, email, password) => {
const response = await API.post("/register", {
    name: name.trim(),
    email: email.trim(),
    password,
});

return response.data;
};


// Upload
export const uploadAudio = async (file) => {
const formData = new FormData();
formData.append("file", file);

const response = await API.post("/upload", formData);

return response.data;
};


// History
export const getHistory = async () => {
const response = await API.get("/history");
return response.data;
};


// Report
export const getReport = async (id) => {
const response = await API.get(`/history/${id}`);
return response.data;
};


// Dashboard
export const getDashboard = async () => {
const response = await API.get("/dashboard");
return response.data;
};


// Recent
export const getRecentActivity = async () => {
const response = await API.get("/recent");
return response.data;
};


export default API;