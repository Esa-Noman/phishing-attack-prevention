// Login.js
import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function Login() {
    const [formData, setFormData] = useState({ email: "", password: "" });
    const [message, setMessage] = useState("");
    const navigate = useNavigate();

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const res = await axios.post("http://localhost:5000/api/auth/login", formData);
            localStorage.setItem("token", res.data.token);
            navigate("/dashboard");
        } catch (err) {
            setMessage(err.response?.data?.message || "Login failed");
        }
    };

    return (
        <div style={styles.container}>
            <h2>🔐 Company Login</h2>
            <form onSubmit={handleSubmit} style={styles.card}>
                <input type="email" name="email" placeholder="Email" onChange={handleChange} required style={styles.input} />
                <input type="password" name="password" placeholder="Password" onChange={handleChange} required style={styles.input} />
                <button type="submit" style={styles.primaryBtn}>Login</button>
            </form>
            {message && <div style={styles.message}>{message}</div>}
        </div>
    );
}

const styles = {
    container: {
        maxWidth: "400px",
        margin: "80px auto",
        fontFamily: "Arial, sans-serif",
        textAlign: "center"
    },
    card: {
        padding: "20px",
        backgroundColor: "#f9f9f9",
        borderRadius: "8px",
        boxShadow: "0 2px 4px rgba(0,0,0,0.1)"
    },
    input: {
        width: "100%",
        padding: "10px",
        margin: "10px 0",
        borderRadius: "4px",
        border: "1px solid #ccc"
    },
    primaryBtn: {
        background: "#1677ff",
        color: "white",
        padding: "10px 16px",
        border: "none",
        borderRadius: "4px",
        cursor: "pointer",
        marginTop: "10px"
    },
    message: {
        marginTop: "15px",
        background: "#fffbe6",
        padding: "10px",
        borderRadius: "4px",
        border: "1px solid #ffe58f"
    }
};

export default Login;
