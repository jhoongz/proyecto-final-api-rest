import jwt from "jsonwebtoken";

// Verify JWT token
const authMiddleware = (req, res, next) => {
    const authHeader = req.headers.authorization;

    // Check if token exists
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
        return res.status(401).json({
            error: "Access denied. Token required"
        });
    }

    const token = authHeader.split(" ")[1];

    // Check if token is present
    if (!token) {
        return res.status(401).json({
            error: "Invalid or expired token"
        });
    }

    // Check JWT configuration
    if (!process.env.JWT_SECRET) {
        console.error("JWT_SECRET is not configured");

        return res.status(500).json({
            error: "Internal server error"
        });
    }

    try {
        // Verify token
        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        req.user = decoded;

        next();
    } catch (error) {
        return res.status(401).json({
            error: "Invalid or expired token"
        });
    }
};

export default authMiddleware;