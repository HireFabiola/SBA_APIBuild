// Import mongoose to create a schema for the products
const mongoose = require("mongoose");

// Define the schema for the products collection
const productSchema = new mongoose.Schema({
    name: { type: String, required: true },
    description: { type: String, required: true },
    price: { type: Number, required: true, min: 0 },
    category: { type: String, required: true },
    inStock: { type: Boolean, default: true },
    tags: [{ type: String }],
    createdAt: { type: Date, default: Date.now }
});

// Compile the schema into a model and export it
const Product = mongoose.model("Product", productSchema);
module.exports = Product;