import * as Product from "../models/products.model.js";

// Validate product data
const validateProduct = (product) => {
    const {
        name,
        description,
        price,
        stock,
        category,
        available
    } = product || {};

    if (
        typeof name !== "string" || !name.trim() ||
        typeof description !== "string" || !description.trim() ||
        typeof price !== "number" || !Number.isFinite(price) || price <= 0 ||
        typeof stock !== "number" || !Number.isInteger(stock) || stock < 0 ||
        typeof category !== "string" || !category.trim() ||
        typeof available !== "boolean"
    ) {
        const error = new Error("Invalid product data");
        error.statusCode = 400;
        throw error;
    }

    return {
        name: name.trim(),
        description: description.trim(),
        price,
        stock,
        category: category.trim(),
        available
    };
};

// Get all products
export const getAllProducts = async () => {
    return await Product.getAll();
};

// Get product by ID
export const getProductById = async (id) => {
    const product = await Product.getById(id);

    if (!product) {
        const error = new Error("Product not found");
        error.statusCode = 404;
        throw error;
    }

    return product;
};

// Create a new product
export const createProduct = async (product) => {
    const validatedProduct = validateProduct(product);

    return await Product.create(validatedProduct);
};

// Update an existing product
export const updateProduct = async (id, product) => {
    const validatedProduct = validateProduct(product);

    const updatedProduct = await Product.update(id, validatedProduct);

    if (!updatedProduct) {
        const error = new Error("Product not found");
        error.statusCode = 404;
        throw error;
    }

    return updatedProduct;
};

// Delete product by ID
export const deleteProduct = async (id) => {
    const deleted = await Product.remove(id);

    if (!deleted) {
        const error = new Error("Product not found");
        error.statusCode = 404;
        throw error;
    }

    return { message: "Product deleted successfully" };
};