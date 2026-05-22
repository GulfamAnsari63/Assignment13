const express = require('express');
const userController = require('./controllers/userController');

const app = express();

// Middleware to parse JSON request bodies
app.use(express.json());

// Routes
app.post('/api/users', userController.createUser);

module.exports = app;