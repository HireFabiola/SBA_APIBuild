// DEPENDENCIES
require("dotenv").config();
const express = require("express");
const app = express();
const db = require("./db/connection");
const Product = require("./models/Product");

// MIDDLEWARE
app.use(express.json());

// Welcome route
app.get("/", (req, res) => {
    res.send("Welcome to the Product API!");
});

// Mount the products route to be prefixed with /api/products
const productRouter = require("./routes/productRoutes");
app.use("/api/products", productRouter);

// PORT
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});