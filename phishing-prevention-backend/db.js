const mongoose = require('mongoose');

mongoose.connect('mongodb://localhost/phishing-prevention', {
  useNewUrlParser: true,
  useUnifiedTopology: true,
});

const db = mongoose.connection;

db.on('error', (error) => console.error(error));
db.once('open', () => console.log('Database connected successfully.'));
