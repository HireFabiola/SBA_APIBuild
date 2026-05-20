// DEPENDENCIES
require("dotenv").config();
const express = require("express");
const app = express();
const db = require("./db/connection");
const Product = require("./models/Product");

// MIDDLEWARE
app.use(express.json());

// ROUTES
app.get("/", (req, res) => {
    res.send("Welcome to the Product API!");
});

// PORT
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});