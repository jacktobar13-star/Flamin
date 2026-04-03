const express = require('express');
const cors = require('cors');
const path = require('path');
const contactRoute = require('./routes/contact');
const menu = require('./data/menu.json');
const reviews = require('./data/reviews.json');

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

// API routes
app.get('/api/menu', (req, res) => {
  res.json(menu);
});

app.get('/api/reviews', (req, res) => {
  res.json(reviews);
});

app.use('/api/contact', contactRoute);

// Serve production build
const distPath = path.join(__dirname, '../client/dist');
app.use(express.static(distPath));
app.get('*', (req, res) => {
  res.sendFile(path.join(distPath, 'index.html'));
});

app.listen(PORT, () => {
  console.log(`Flamin Feathers server running on http://localhost:${PORT}`);
});
