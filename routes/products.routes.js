import express from "express";

import {
    getProducts,
    getProductById,
    createProduct,
    deleteProduct
} from "../controllers/products.controller.js";

const router = express.Router();

// Get all products
router.get("/", getProducts);

// Get product by ID
router.get("/:id", getProductById);

// Create a new product
router.post("/create", createProduct);

// Delete product by ID
router.delete("/:id", deleteProduct);

export default router;