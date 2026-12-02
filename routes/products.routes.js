import express from "express";

import {
    getProducts,
    getProductById,
    createProduct,
    updateProduct,
    deleteProduct
} from "../controllers/products.controller.js";

import authMiddleware from "../middlewares/auth.middleware.js";

const router = express.Router();

// Protect all product routes
router.use(authMiddleware);

// Get all products
router.get("/", getProducts);

// Get product by ID
router.get("/:id", getProductById);

// Create a new product
router.post("/create", createProduct);

// Update product by ID
router.put("/:id", updateProduct);

// Delete product by ID
router.delete("/:id", deleteProduct);

export default router;