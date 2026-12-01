const mongoose = require("mongoose");
const Review = require("../models/Review");
const Book = require("../models/Book");

// Checks that rating is a whole number from 1 to 5 and comment is not empty
const validateReview = (rating, comment) => {
    const ratingNumber = Number(rating);
    if (!rating || !comment || !comment.trim()) {
        return "Rating and comment are required";
    }
    if (!Number.isInteger(ratingNumber) || ratingNumber < 1 || ratingNumber > 5) {
        return "Rating must be a number between 1 and 5";
    }
    return null; // no error
};

// GET /api/books/:bookId/reviews  (public)
const getReviews = async (req, res) => {
    try {
        const { bookId } = req.params;
        if (!mongoose.Types.ObjectId.isValid(bookId)) {
            return res.status(400).json({ message: "Invalid book ID" });
        }

        // populate("user", "name") replaces the user id with the user's name
        const reviews = await Review.find({ book: bookId })
            .populate("user", "name")
            .sort({ createdAt: -1 });

        res.status(200).json(reviews);
    } catch (error) {
        console.log(error);
        res.status(500).json({ message: "Server error" });
    }
};

// POST /api/books/:bookId/reviews  (logged-in user)
const createReview = async (req, res) => {
    try {
        const { bookId } = req.params;
        const { rating, comment } = req.body;

        if (!mongoose.Types.ObjectId.isValid(bookId)) {
            return res.status(400).json({ message: "Invalid book ID" });
        }

        const errorMessage = validateReview(rating, comment);
        if (errorMessage) {
            return res.status(400).json({ message: errorMessage });
        }

        const book = await Book.findById(bookId);
        if (!book) {
            return res.status(404).json({ message: "Book not found" });
        }

        // Only one review per user per book
        const existingReview = await Review.findOne({ book: bookId, user: req.user._id });
        if (existingReview) {
            return res
                .status(400)
                .json({ message: "You already reviewed this book. Please edit your existing review." });
        }

        const review = await Review.create({
            book: bookId,
            user: req.user._id,
            rating: Number(rating),
            comment,
        });

        res.status(201).json({ message: "Review added", review });
    } catch (error) {
        console.log(error);
        res.status(500).json({ message: "Server error" });
    }
};

// PUT /api/reviews/:id  (only the owner)
const updateReview = async (req, res) => {
    try {
        if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
            return res.status(400).json({ message: "Invalid review ID" });
        }

        const { rating, comment } = req.body;
        const errorMessage = validateReview(rating, comment);
        if (errorMessage) {
            return res.status(400).json({ message: errorMessage });
        }

        const review = await Review.findById(req.params.id);
        if (!review) {
            return res.status(404).json({ message: "Review not found" });
        }

        // Ownership check
        if (review.user.toString() !== req.user._id.toString()) {
            return res.status(403).json({ message: "You can only edit your own review" });
        }

        review.rating = Number(rating);
        review.comment = comment;
        await review.save();

        res.status(200).json({ message: "Review updated", review });
    } catch (error) {
        console.log(error);
        res.status(500).json({ message: "Server error" });
    }
};

// DELETE /api/reviews/:id  (only the owner)
const deleteReview = async (req, res) => {
    try {
        if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
            return res.status(400).json({ message: "Invalid review ID" });
        }

        const review = await Review.findById(req.params.id);
        if (!review) {
            return res.status(404).json({ message: "Review not found" });
        }

        if (review.user.toString() !== req.user._id.toString()) {
            return res.status(403).json({ message: "You can only delete your own review" });
        }

        await review.deleteOne();
        res.status(200).json({ message: "Review deleted" });
    } catch (error) {
        console.log(error);
        res.status(500).json({ message: "Server error" });
    }
};

module.exports = { getReviews, createReview, updateReview, deleteReview };