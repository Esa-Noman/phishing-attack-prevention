
import React, { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";


function Dashboard() {
    const [domain, setDomain] = useState("");
    const [domains, setDomains] = useState([]);
    const [securityCodes, setSecurityCodes] = useState({});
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

    const fetchDomains = async (token) => {
        try {
            const res = await axios.get("http://localhost:5000/api/domain/user-domains", {
                headers: { Authorization: `Bearer ${token}` }
            });
            setDomains(res.data.domains);
        } catch (err) {
            setMessage("Error fetching domains.");
        }
    };

    const handleRegisterDomain = async (e) => {
        e.preventDefault();
        try {
            const token = localStorage.getItem("token");
            const res = await axios.post(
                "http://localhost:5000/api/domain/register-domain",
                { domain },
                { headers: { Authorization: `Bearer ${token}` } }
            );
            setMessage(res.data.message);
            setDomain("");
            fetchDomains(token);
        } catch (err) {
            setMessage("Failed to register domain.");
        }
    };

    const handleUpdateSecurityCode = async (domain) => {
        try {
            const token = localStorage.getItem("token");
            const res = await axios.post(
                "http://localhost:5000/api/domain/update-security-code",
                { domain, securityCode: securityCodes[domain] || "" },
                { headers: { Authorization: `Bearer ${token}` } }
            );
            setMessage(res.data.message);
        } catch (err) {
            setMessage("Error updating security code.");
        }
    };

    const handleLogout = () => {
        localStorage.removeItem("token");
        navigate("/");
    };

    return (
        <div style={styles.container}>
            <div style={styles.header}>
                <h1>🔐 Security Dashboard</h1>
                <button onClick={handleLogout} style={styles.logoutBtn}>Logout</button>
            </div>

            <form onSubmit={handleRegisterDomain} style={styles.card}>
                <h3>➕ Register a New Domain</h3>
                <input
                    style={styles.input}
                    type="text"
                    placeholder="e.g., example.com"
                    value={domain}
                    onChange={(e) => setDomain(e.target.value)}
                    required
                />
                <button style={styles.primaryBtn} type="submit">Register Domain</button>
            </form>

            <div style={styles.card}>
                <h3>🔄 Update Security Code</h3>
                {domains.length === 0 ? (
                    <p>No domains registered.</p>
                ) : (
                    domains.map((d) => (
                        <div key={d.domain} style={styles.row}>
                            <strong>{d.domain}</strong>
                            <input
                                style={styles.input}
                                type="text"
                                placeholder="New Code"
                                value={securityCodes[d.domain] || ""}
                                onChange={(e) =>
                                    setSecurityCodes({ ...securityCodes, [d.domain]: e.target.value })
                                }
                            />
                            <button
                                style={styles.updateBtn}
                                onClick={() => handleUpdateSecurityCode(d.domain)}
                            >
                                Update
                            </button>
                        </div>
                    ))
                )}
            </div>

            {message && <div style={styles.message}>{message}</div>}
        </div>
    );
}

const handleDelete = async (domainId) => {
    if (window.confirm("Are you sure you want to delete this domain?")) {
        try {
            const token = localStorage.getItem("token");
            await axios.delete(`http://localhost:5000/api/domain/delete-domain/${domainId}`, {
                headers: { Authorization: token }
            });
            alert("Domain deleted successfully.");
            window.location.reload(); // Reload page or refresh domains
        } catch (error) {
            console.error(error);
            alert("Error deleting domain.");
        }
    }
};


const styles = {
    container: {
        fontFamily: "Arial, sans-serif",
        padding: "30px",
        maxWidth: "700px",
        margin: "auto"
    },
    header: {
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center"
    },
    logoutBtn: {
        background: "#ff4d4f",
        color: "white",
        border: "none",
        padding: "10px 20px",
        borderRadius: "4px",
        cursor: "pointer"
    },
    card: {
        backgroundColor: "#f9f9f9",
        padding: "20px",
        marginTop: "20px",
        borderRadius: "8px",
        boxShadow: "0 2px 4px rgba(0,0,0,0.1)"
    },
    row: {
        display: "flex",
        alignItems: "center",
        gap: "10px",
        marginBottom: "10px"
    },
    input: {
        padding: "8px",
        flex: 1,
        border: "1px solid #ccc",
        borderRadius: "4px"
    },
    primaryBtn: {
        padding: "10px 16px",
        background: "#1677ff",
        color: "white",
        border: "none",
        borderRadius: "4px",
        cursor: "pointer",
        marginTop: "10px"
    },
    updateBtn: {
        padding: "8px 12px",
        background: "#52c41a",
        color: "white",
        border: "none",
        borderRadius: "4px",
        cursor: "pointer"
    },
    message: {
        marginTop: "20px",
        padding: "10px",
        backgroundColor: "#fffbe6",
        border: "1px solid #ffe58f",
        borderRadius: "4px"
    }
};

export default Dashboard;
