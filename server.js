require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const bodyParser = require("body-parser");

const app = express();
app.use(cors());
app.use(bodyParser.json());


const authRoutes = require("./routes/authRoutes");
if (typeof domainRoutes === "undefined") {  
    var domainRoutes = require("./routes/domainRoutes");
}


app.use("/api/auth", authRoutes);
app.use("/api/domain", domainRoutes);


mongoose.connect(process.env.MONGO_URI, { useNewUrlParser: true, useUnifiedTopology: true })
    .then(() => console.log(" MongoDB Connected"))
    .catch(err => console.error(" MongoDB Connection Error:", err));


const PORT = process.env.PORT || 5000;  
app.listen(PORT, () => console.log(` Server running on port ${PORT}`));
