import db from "../config/firebase.js";

const productsCollection = db.collection("products");

// Get all products
export const getAll = async () => {
    const snapshot = await productsCollection.get();

    return snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
    }));
};

// Get product by ID
export const getById = async (id) => {
    const doc = await productsCollection.doc(id).get();

    if (!doc.exists) {
        return null;
    }

    return {
        id: doc.id,
        ...doc.data(),
    };
};

// Create a new product
export const create = async (product) => {
    const docRef = await productsCollection.add(product);

    const newDoc = await docRef.get();

    return {
        id: newDoc.id,
        ...newDoc.data(),
    };
};

// Update an existing product
export const update = async (id, product) => {
    const docRef = productsCollection.doc(id);
    const doc = await docRef.get();

    if (!doc.exists) {
        return null;
    }

    await docRef.update(product);

    const updatedDoc = await docRef.get();

    return {
        id: updatedDoc.id,
        ...updatedDoc.data(),
    };
};

// Delete product by ID
export const remove = async (id) => {
    const docRef = productsCollection.doc(id);
    const doc = await docRef.get();

    if (!doc.exists) {
        return false;
    }

    await docRef.delete();

    return true;
};