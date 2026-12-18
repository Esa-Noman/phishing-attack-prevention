const express = require("express");
const app = express();
const PORT = 3002;

// Middleware to add custom security header
app.use((req, res, next) => {
    res.setHeader("X-SECURITY-CODE", "newSecureCode2");
    console.log("🔒 Sent security header: X-SECURITY-CODE: newSecureCode2");
    next();
});


// Serve static files (HTML)
app.use(express.static("public"));

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
