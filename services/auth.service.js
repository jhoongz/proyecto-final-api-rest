import jwt from "jsonwebtoken";

// User login
export const login = async ({ email, password }) => {
    // Validate required fields
    if (!email || !password) {
        const error = new Error("Email and password are required");
        error.statusCode = 400;
        throw error;
    }

    // Validate user credentials
    if (
        email !== process.env.AUTH_EMAIL ||
        password !== process.env.AUTH_PASSWORD
    ) {
        const error = new Error("Invalid email or password");
        error.statusCode = 401;
        throw error;
    }

    // Generate JWT
    const token = jwt.sign(
        { email },
        process.env.JWT_SECRET,
        { expiresIn: process.env.JWT_EXPIRES_IN || "1h" }
    );

    return token;
};