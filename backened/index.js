const express = require('express');
const connectToMongo = require("./db");
const cors = require('cors');
const app = express();
const port = 5000;
// Connect to MongoDB
connectToMongo();
// Middleware to parse JSON - MUST be before routes
app.use(express.json());
app.use(cors());
// Available Routes
app.use('/api/auth', require('./routes/auth'));
app.use('/api/notes', require('./routes/notes'));
// Basic route
app.get('/', (req, res) => {
    res.json({ message: 'Welcome to iNotebook Backend!' });
});
// Start server
app.listen(port,() => {
    console.log(`iNotebook backend listening at http://localhost:${port}`);
});