import express from "express";

const router = express.Router();

// User login
router.post("/login", (req, res) => {
    res.status(501).json({
        message: "User login - Not implemented yet"
    });
});

export default router;
