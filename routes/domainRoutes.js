const express = require("express");
const router = express.Router();
const Domain = require("../models/Domain");
const User = require("../models/User");
const jwt = require("jsonwebtoken");


router.post("/register-domain", async (req, res) => {
    try {
        const authHeader = req.headers.authorization;
        if (!authHeader) {
            return res.status(401).json({ message: "Unauthorized: No token provided" });
        }

        const token = authHeader.split(" ")[1];
        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        const user = await User.findById(decoded.id);
        if (!user) {
            return res.status(401).json({ message: "Unauthorized: User not found" });
        }

        const { domain } = req.body;
        if (!domain) {
            return res.status(400).json({ message: "Domain is required." });
        }

        const normalizedDomain = domain.toLowerCase().trim();
        const existingDomain = await Domain.findOne({ domain: normalizedDomain });
        if (existingDomain) {
            return res.status(400).json({ message: "This domain is already registered." });
        }

        const newDomain = new Domain({
            domain: normalizedDomain,
            ownerEmail: user.email,
            securityCode: "",
        });

        await newDomain.save();
        res.json({ message: "Domain registered successfully!" });
    } catch (err) {
        console.error("❌ Error registering domain:", err);
        res.status(500).json({ message: "Error registering domain.", error: err.message });
    }
});


router.get("/user-domains", async (req, res) => {
    try {
        const authHeader = req.headers.authorization;
        if (!authHeader) {
            return res.status(401).json({ message: "Unauthorized: No token provided" });
        }

        const token = authHeader.split(" ")[1];
        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        const user = await User.findById(decoded.id);
        if (!user) {
            return res.status(401).json({ message: "Unauthorized: User not found" });
        }

        const domains = await Domain.find({ ownerEmail: user.email });

        if (domains.length === 0) {
            return res.status(404).json({ message: "No registered domains found for this user." });
        }

        res.json({ domains });
    } catch (err) {
        console.error(" Error retrieving user's domains:", err);
        res.status(500).json({ message: "Error retrieving user's domains.", error: err.message });
    }
});


router.post("/update-security-code", async (req, res) => {
    try {
        const authHeader = req.headers.authorization;
        if (!authHeader) {
            return res.status(401).json({ message: "Unauthorized: No token provided" });
        }

        const token = authHeader.split(" ")[1];
        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        const user = await User.findById(decoded.id);
        if (!user) {
            return res.status(401).json({ message: "Unauthorized: User not found" });
        }

        const { domain, securityCode } = req.body;
        if (!domain || !securityCode) {
            return res.status(400).json({ message: "Domain and security code are required." });
        }

        const domainEntry = await Domain.findOne({ domain, ownerEmail: user.email });

        if (!domainEntry) {
            return res.status(404).json({ message: "Domain not registered for this user." });
        }

        domainEntry.securityCode = securityCode;
        await domainEntry.save();

        res.json({ message: "Security code updated successfully!" });
    } catch (err) {
        console.error(" Error updating security code:", err);
        res.status(500).json({ message: "Error updating security code." });
    }
});


router.get("/get-security-code", async (req, res) => {
    try {
        const { domain } = req.query;
        if (!domain) return res.status(400).json({ message: "Domain is required." });

        const normalizedDomain = domain.toLowerCase().trim();
        const record = await Domain.findOne({ domain: normalizedDomain });

        if (!record) {
            return res.status(404).json({ message: "Domain not found." });
        }

        res.json({ securityCode: record.securityCode });
    } catch (err) {
        console.error(" Error fetching security code:", err);
        res.status(500).json({ message: "Server error." });
    }
});

router.delete("/delete-domain/:id", async (req, res) => {
    try {
        const domainId = req.params.id;

        const domain = await Domain.findById(domainId);
        if (!domain) {
            return res.status(404).json({ message: "Domain not found." });
        }

        

        await Domain.findByIdAndDelete(domainId);

        res.json({ message: "Domain deleted successfully." });
    } catch (err) {
        console.error("❌ Error deleting domain:", err);
        res.status(500).json({ message: "Server error while deleting domain." });
    }
});



module.exports = router;
