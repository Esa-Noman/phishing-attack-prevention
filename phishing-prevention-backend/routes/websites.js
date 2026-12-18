const express = require('express');
const router = express.Router();
const Website = require('../models/Website');

// Add new website
router.post('/websites', async (req, res) => {
  try {
    const { domain, securityCode, verificationMethod } = req.body;
    const newWebsite = new Website({ domain, securityCode, verificationMethod });
    await newWebsite.save();
    res.status(201).json(newWebsite);
  } catch (error) {
    res.status(400).json({ error: 'Error adding website' });
  }
});

// Get all websites
router.get('/websites', async (req, res) => {
  try {
    const websites = await Website.find();
    res.status(200).json(websites);
  } catch (error) {
    res.status(400).json({ error: 'Error fetching websites' });
  }
});

module.exports = router;
