import * as authService from "../services/auth.service.js";

// User login
export const login = async (req, res) => {
    try {
        const token = await authService.login(req.body);

        res.status(200).json({
            token: token
        });
    } catch (error) {
        const statusCode = error.statusCode || 500;

        res.status(statusCode).json({
            error: statusCode >= 500
                ? "Internal server error"
                : error.message
        });
    }
};