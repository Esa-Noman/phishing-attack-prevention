const express = require("express");
const app = express();
const PORT = 3001;

// Middleware to add custom security header
app.use((req, res, next) => {
    res.setHeader("X-SECURITY-CODE", "secure125");
    console.log("🔒 Sent security header: X-SECURITY-CODE: secure125");
    next();
});


// Serve static files (HTML)
app.use(express.static("public"));

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
