const mongoose = require("mongoose");

const DomainSchema = new mongoose.Schema({
    domain: { type: String, required: true, unique: true },
    ownerEmail: { type: String, required: true },  
    securityCode: { type: String, default: "" },  
});

module.exports = mongoose.model("Domain", DomainSchema);
