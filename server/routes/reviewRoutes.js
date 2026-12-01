const express = require("express");
const router = express.Router();
const {
    getReviews, createReview, updateReview, deleteReview,
} = require("../controllers/reviewController");
const authMiddleware = require("../middleware/authMiddleware");

// This router is mounted at /api in server.js
router.get("/books/:bookId/reviews", getReviews);
router.post("/books/:bookId/reviews", authMiddleware, createReview);
router.put("/reviews/:id", authMiddleware, updateReview);
router.delete("/reviews/:id", authMiddleware, deleteReview);

module.exports = router;