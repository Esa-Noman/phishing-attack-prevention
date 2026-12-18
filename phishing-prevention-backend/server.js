const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const bodyParser = require('body-parser');
const websiteRoutes = require('./routes/websites');
const db = require('./db'); // MongoDB connection

const app = express();
const port = 5000;

app.use(cors());
app.use(bodyParser.json());

app.use('/api', websiteRoutes);

app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});
