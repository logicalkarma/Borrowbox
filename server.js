// Simple Express server for BorrowBox
const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(express.json());
app.use(express.static(path.join(__dirname)));

// Serve HTML files
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

app.get('/browse', (req, res) => {
    res.sendFile(path.join(__dirname, 'browse.html'));
});

app.get('/login', (req, res) => {
    res.sendFile(path.join(__dirname, 'login.html'));
});

app.get('/register', (req, res) => {
    res.sendFile(path.join(__dirname, 'register.html'));
});

app.get('/my-items', (req, res) => {
    res.sendFile(path.join(__dirname, 'my-items.html'));
});

app.get('/requests', (req, res) => {
    res.sendFile(path.join(__dirname, 'requests.html'));
});

// Basic API endpoints (for future expansion)
app.get('/api/items', (req, res) => {
    // In a real app, this would fetch from a database
    res.json({ message: 'Items endpoint - ready for database integration' });
});

app.post('/api/items', (req, res) => {
    // In a real app, this would save to a database
    res.json({ message: 'Item created - ready for database integration' });
});

// Start server
app.listen(PORT, () => {
    console.log(`BorrowBox server is running on http://localhost:${PORT}`);
});

