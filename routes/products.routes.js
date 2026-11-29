import express from "express";

const router = express.Router();

// Get all products
router.get("/", (req, res) => {
    res.status(501).json({
        message: "Get all products - Not implemented yet"
    });
});

// Get product by ID
router.get("/:id", (req, res) => {
    res.status(501).json({
        message: "Get product by ID - Not implemented yet"
    });
});

// Create a new product
router.post("/create", (req, res) => {
    res.status(501).json({
        message: "Create product - Not implemented yet"
    });
});

// Delete product by ID
router.delete("/:id", (req, res) => {
    res.status(501).json({
        message: "Delete product - Not implemented yet"
    });
});

export default router;