import * as authService from "../services/auth.service.js";

// User login
export const login = async (req, res) => {
    try {
        const token = await authService.login(req.body);

        res.status(200).json({
            token: token
        });
    } catch (error) {
        res.status(error.statusCode || 500).json({
            error: error.message
        });
    }
};
