import * as Product from "../models/products.model.js";

export const getAllProducts = async () => {
    return await Product.getAll();
    };

    export const getProductById = async (id) => {
    const product = await Product.getById(id);

    if (!product) {
        const error = new Error("Product not found");
        error.statusCode = 404;
        throw error;
    }

    return product;
    };

    export const createProduct = async (product) => {
    return await Product.create(product);
    };

    export const deleteProduct = async (id) => {
    const deleted = await Product.remove(id);

    if (!deleted) {
        const error = new Error("Product not found");
        error.statusCode = 404;
        throw error;
    }

    return { message: "Product deleted successfully" };
};