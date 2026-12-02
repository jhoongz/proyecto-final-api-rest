import * as productsService from "../services/products.service.js";

// Handle controller errors
const handleError = (res, error) => {
    const statusCode = error.statusCode || 500;

    res.status(statusCode).json({
        error: statusCode >= 500
            ? "Internal server error"
            : error.message
    });
};

// Get all products
export const getProducts = async (req, res) => {
    try {
        const products = await productsService.getAllProducts();

        res.status(200).json(products);
    } catch (error) {
        handleError(res, error);
    }
};

// Get product by ID
export const getProductById = async (req, res) => {
    try {
        const product = await productsService.getProductById(req.params.id);

        res.status(200).json(product);
    } catch (error) {
        handleError(res, error);
    }
};

// Create a new product
export const createProduct = async (req, res) => {
    try {
        const product = await productsService.createProduct(req.body);

        res.status(201).json(product);
    } catch (error) {
        handleError(res, error);
    }
};

// Update product
export const updateProduct = async (req, res) => {
    try {
        const product = await productsService.updateProduct(
            req.params.id,
            req.body
        );

        res.status(200).json(product);
    } catch (error) {
        handleError(res, error);
    }
};

// Delete product by ID
export const deleteProduct = async (req, res) => {
    try {
        const result = await productsService.deleteProduct(req.params.id);

        res.status(200).json(result);
    } catch (error) {
        handleError(res, error);
    }
};