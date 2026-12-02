import * as productsService from "../services/products.service.js";

// Get all products
export const getProducts = async (req, res) => {
    try {
        const products = await productsService.getAllProducts();

        res.status(200).json(products);
    } catch (error) {
        res.status(error.statusCode || 500).json({
            error: error.message
        });
    }
};

// Get product by ID
export const getProductById = async (req, res) => {
    try {
        const product = await productsService.getProductById(req.params.id);

        res.status(200).json(product);
    } catch (error) {
        res.status(error.statusCode || 500).json({
            error: error.message
        });
    }
};

// Create a new product
export const createProduct = async (req, res) => {
    try {
        const product = await productsService.createProduct(req.body);

        res.status(201).json(product);
    } catch (error) {
        res.status(error.statusCode || 500).json({
            error: error.message
        });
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
        res.status(error.statusCode || 500).json({
            error: error.message
        });
    }
};


// Delete product by ID
export const deleteProduct = async (req, res) => {
    try {
        const result = await productsService.deleteProduct(req.params.id);

        res.status(200).json(result);
    } catch (error) {
        res.status(error.statusCode || 500).json({
            error: error.message
        });
    }
};