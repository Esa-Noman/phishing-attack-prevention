const mongoose = require("mongoose");

const UserSchema = new mongoose.Schema({
    companyName: String,
    email: { type: String, unique: true },
    password: String,
    verified: { type: Boolean, default: false } // Verification status
});


module.exports = mongoose.model("User", UserSchema);
