const express = require("express");
const router = express.Router();
const {
    getBooks, getBookById, createBook, updateBook, deleteBook,
} = require("../controllers/bookController");
const authMiddleware = require("../middleware/authMiddleware");
const adminMiddleware = require("../middleware/adminMiddleware");

// Public
router.get("/", getBooks);
router.get("/:id", getBookById);

// Admin only: must be logged in AND be an admin
router.post("/", authMiddleware, adminMiddleware, createBook);
router.put("/:id", authMiddleware, adminMiddleware, updateBook);
router.delete("/:id", authMiddleware, adminMiddleware, deleteBook);

module.exports = router;