const express = require("express");
const bcrypt = require("bcryptjs");

const jwt = require("jsonwebtoken");
const User = require("../models/User");

const router = express.Router();


router.post("/register", async (req, res) => {
    try {
        const { companyName, email, password } = req.body;

        let user = await User.findOne({ email });
        if (user) return res.status(400).json({ message: "Email already registered." });

        
        const hashedPassword = await bcrypt.hash(password, 10);

        user = new User({ companyName, email, password: hashedPassword });

        await user.save();
        res.json({ message: "Company registered successfully!" });
    } catch (err) {
        console.error(" Registration Error:", err);
        res.status(500).json({ message: "Server error during registration." });
    }
});


router.post("/login", async (req, res) => {
    try {
        const { email, password } = req.body;
        const user = await User.findOne({ email });

        if (!user) {
            return res.status(400).json({ message: "Invalid credentials. User not found." });
        }

        

        
        const isMatch = await bcrypt.compare(password, user.password);

        if (!isMatch) {
            console.log("❌ Passwords do not match!");
            return res.status(400).json({ message: "Invalid credentials. Incorrect password." });
        }

        console.log("✅ Password matched!");

        // Generate JWT Token
        const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: "1h" });

        res.json({ token, message: "Login successful!" });
    } catch (err) {
        console.error(" Login Error:", err);
        res.status(500).json({ message: "Server error during login." });
    }
});


module.exports = router;
