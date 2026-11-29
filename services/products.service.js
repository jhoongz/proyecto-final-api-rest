const notImplemented = () => {
    const error = new Error("Product service not implemented yet");
    error.statusCode = 501;
    throw error;
};

// Get all products
export const getAllProducts = async () => {
    return notImplemented();
};

// Get product by ID
export const getProductById = async (id) => {
    return notImplemented();
};

// Create a new product
export const createProduct = async (productData) => {
    return notImplemented();
};

// Delete product by ID
export const deleteProduct = async (id) => {
    return notImplemented();
};
