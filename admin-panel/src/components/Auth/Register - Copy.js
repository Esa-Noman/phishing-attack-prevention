import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function Register() {
    const [formData, setFormData] = useState({ companyName: "", email: "", password: "" });
    const [message, setMessage] = useState("");  // Show success/error messages
    const navigate = useNavigate();

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setMessage("Registering...");  // Show loading state

        try {
            const response = await axios.post("http://localhost:5000/api/auth/register", formData);
            setMessage(response.data.message || "Registration successful! Please log in.");
            setTimeout(() => navigate("/"), 2000);  // Redirect after success
        } catch (err) {
            setMessage(err.response?.data?.message || "Registration failed.");
        }
    };

    return (
        <div>
            <h2>Company Registration</h2>
            <form onSubmit={handleSubmit}>
                <input type="text" name="companyName" placeholder="Company Name" onChange={handleChange} required />
                <input type="email" name="email" placeholder="Email" onChange={handleChange} required />
                <input type="password" name="password" placeholder="Password" onChange={handleChange} required />
                <button type="submit">Register</button>
            </form>
            {message && <p>{message}</p>}  {/* Show messages */}
        </div>
    );
}

export default Register;
