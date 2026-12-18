const mongoose = require('mongoose');

const websiteSchema = new mongoose.Schema({
  domain: { type: String, required: true },
  securityCode: { type: String, required: true },
  verificationMethod: { type: String, required: true },
});

module.exports = mongoose.model('Website', websiteSchema);
