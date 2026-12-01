const express = require("express");
const router = express.Router();
const User = require("../models/User");
const Book = require("../models/Book");
const Review = require("../models/Review");
const authMiddleware = require("../middleware/authMiddleware");
const adminMiddleware = require("../middleware/adminMiddleware");

// GET /api/admin/stats
router.get("/stats", authMiddleware, adminMiddleware, async (req, res) => {
    try {
        const totalBooks = await Book.countDocuments();
        const totalUsers = await User.countDocuments();
        const totalReviews = await Review.countDocuments();
        res.status(200).json({ totalBooks, totalUsers, totalReviews });
    } catch (error) {
        console.log(error);
        res.status(500).json({ message: "Server error" });
    }
});

module.exports = router;