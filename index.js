import express from "express";
import cors from "cors";
import bodyParser from "body-parser";
import dotenv from "dotenv";

import productsRoutes from "./routes/products.routes.js";
import authRoutes from "./routes/auth.routes.js";

// Load environment variables
dotenv.config();

// Create Express application
const app = express();

// Server port
const PORT = process.env.PORT || 3000;

// Middlewares
app.use(cors());
app.use(bodyParser.json());

// Routes
app.use("/api/products", productsRoutes);
app.use("/auth", authRoutes);

// Test route
app.get("/", (req, res) => {
    res.status(200).json({
        message: "API REST is running"
    });
});

// Handle unknown routes
app.use((req, res) => {
    res.status(404).json({
        error: "Route not found"
    });
});

// Handle application errors
app.use((err, req, res, next) => {
    console.error(err);

    // Handle invalid JSON
    if (err.type === "entity.parse.failed") {
        return res.status(400).json({
            error: "Invalid JSON format"
        });
    }

    // Handle oversized requests
    if (err.type === "entity.too.large") {
        return res.status(413).json({
            error: "Request body is too large"
        });
    }

    // Handle unexpected errors
    res.status(500).json({
        error: "Internal server error"
    });
});

// Start server
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});