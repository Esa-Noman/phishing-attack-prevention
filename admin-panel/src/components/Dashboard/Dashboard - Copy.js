import React, { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function Dashboard() {
    const [domain, setDomain] = useState("");
    const [ownerEmail, setOwnerEmail] = useState("");
    const [domains, setDomains] = useState([]);  // Store user's registered domains
    const [securityCodes, setSecurityCodes] = useState({});  // Store updated security codes
    const [message, setMessage] = useState("");
    const navigate = useNavigate();

    useEffect(() => {
        const token = localStorage.getItem("token");
        if (!token) {
            navigate("/");
        } else {
            fetchDomains(token);
        }
    }, [navigate]);

    // ✅ Fetch registered domains for the logged-in user
    const fetchDomains = async (token) => {
        try {
            const res = await axios.get("http://localhost:5000/api/domain/user-domains", {
                headers: { Authorization: `Bearer ${token}` }  
            });

            setDomains(res.data.domains);
        } catch (err) {
            setMessage("Error fetching domains: " + (err.response?.data?.message || "Unknown error"));
            console.error("❌ Error fetching domains:", err.response?.data || err);
        }
    };

    // ✅ Register a New Domain
    const handleRegisterDomain = async (e) => {
        e.preventDefault();
        try {
            const token = localStorage.getItem("token");
            const res = await axios.post(
                "http://localhost:5000/api/domain/register-domain",
                { domain, ownerEmail },
                { headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" } }
            );
            setMessage(res.data.message);
            setDomain("");
            setOwnerEmail("");
            fetchDomains(token); // Reload domains after registration
        } catch (err) {
            setMessage(err.response?.data?.message || "Error registering domain");
            console.error("❌ Error registering domain:", err.response?.data || err);
        }
    };

    // ✅ Update Security Code for a Specific Domain
    const handleUpdateSecurityCode = async (domain) => {
        try {
            const token = localStorage.getItem("token");
            const res = await axios.post(
                "http://localhost:5000/api/domain/update-security-code",
                { domain, securityCode: securityCodes[domain] || "" },
                { headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" } }
            );
            setMessage(res.data.message);
        } catch (err) {
            setMessage(err.response?.data?.message || "Error updating security code");
        }
    };

    // ✅ Logout Function
    const handleLogout = () => {
        localStorage.removeItem("token");
        navigate("/");
    };

    return (
        <div>
            <h2>Dashboard - Manage Security Code</h2>

            {/* ✅ Logout Button */}
            <button onClick={handleLogout} style={{ backgroundColor: "red", color: "white", padding: "10px", marginBottom: "10px", border: "none", cursor: "pointer" }}>
                Logout
            </button>

            {/* ✅ Register Domain Form */}
            <form onSubmit={handleRegisterDomain} style={{ marginBottom: "20px" }}>
                <h3>Register a New Domain</h3>
                <input
                    type="text"
                    placeholder="Your Domain (example.com)"
                    value={domain}
                    onChange={(e) => setDomain(e.target.value)}
                    required
                />
                <input
                    type="email"
                    placeholder="Owner Email"
                    value={ownerEmail}
                    onChange={(e) => setOwnerEmail(e.target.value)}
                    required
                />
                <button type="submit">Register Domain</button>
            </form>

            {/* ✅ Update Security Code Section */}
            <h3>Update Security Code</h3>
            {domains.length === 0 ? (
                <p>No registered domains found.</p>
            ) : (
                <ul>
                    {domains.map((d) => (
                        <li key={d.domain} style={{ marginBottom: "10px" }}>
                            <strong>{d.domain}</strong>
                            <input
                                type="text"
                                placeholder="New Security Code"
                                value={securityCodes[d.domain] || ""}
                                onChange={(e) => setSecurityCodes({ ...securityCodes, [d.domain]: e.target.value })}
                            />
                            <button onClick={() => handleUpdateSecurityCode(d.domain)}>Update</button>
                        </li>
                    ))}
                </ul>
            )}

            {message && <p>{message}</p>}
        </div>
    );
}

const handleRegisterDomain = async (e) => {
    e.preventDefault();
    try {
        const token = localStorage.getItem("token"); // ✅ Get token from local storage

        // ✅ Send only domain name, backend will automatically assign the logged-in user's email
        const res = await axios.post(
            "http://localhost:5000/api/domain/register-domain",
            { domain },  // 🔹 No ownerEmail here
            { headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" } }
        );

        setMessage(res.data.message);
        setDomain("");  // Clear input
        fetchDomains(token); // Reload domains after registration
    } catch (err) {
        setMessage(err.response?.data?.message || "Error registering domain");
        console.error("❌ Error registering domain:", err.response?.data || err);
    }
};


export default Dashboard;
