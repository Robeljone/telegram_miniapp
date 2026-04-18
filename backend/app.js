const express = require("express");
const cors = require("cors");
const path = require("path");

const authRoutes = require("./route/authRoutes");
const productRoutes = require("./route/productRoutes");
const orderRoutes = require("./route/orderRoutes");

const app = express();

app.use(cors());
app.use(express.json());

// Serve static files from frontend directory
app.use(express.static(path.join(__dirname, "../frontend")));

app.use("/api/auth", authRoutes);
app.use("/api/products", productRoutes);
app.use("/api/orders", orderRoutes);

module.exports = app;