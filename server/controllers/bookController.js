const mongoose = require("mongoose");
const Book = require("../models/Book");
const Review = require("../models/Review");
const ReadingList = require("../models/ReadingList"); // created in Step 7

const categories = Book.categories;

// Adds averageRating and reviewCount to a list of books
const addRatings = async (books) => {
    // Group all reviews by book and calculate the average and count
    const stats = await Review.aggregate([
        {
            $group: {
                _id: "$book",
                averageRating: { $avg: "$rating" },
                reviewCount: { $sum: 1 },
            },
        },
    ]);

    return books.map((book) => {
        const stat = stats.find((s) => String(s._id) === String(book._id));
        return {
            ...book.toObject(),
            averageRating: stat ? Number(stat.averageRating.toFixed(2)) : 0,
            reviewCount: stat ? stat.reviewCount : 0,
        };
    });
};

// GET /api/books?search=...&category=...
const getBooks = async (req, res) => {
    try {
        const { search, category } = req.query;
        const filter = {};

        // Search by title OR author (case-insensitive)
        if (search) {
            filter.$or = [
                { title: { $regex: search, $options: "i" } },
                { author: { $regex: search, $options: "i" } },
            ];
        }

        if (category && category !== "All") {
            filter.category = category;
        }

        const books = await Book.find(filter).sort({ createdAt: -1 });
        const booksWithRatings = await addRatings(books);

        res.status(200).json(booksWithRatings);
    } catch (error) {
        console.log(error);
        res.status(500).json({ message: "Server error" });
    }
};

// GET /api/books/:id  -> book + reviews + average rating + review count
const getBookById = async (req, res) => {
    try {
        if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
            return res.status(400).json({ message: "Invalid book ID" });
        }

        const book = await Book.findById(req.params.id);
        if (!book) {
            return res.status(404).json({ message: "Book not found" });
        }

        const reviews = await Review.find({ book: book._id })
            .populate("user", "name")
            .sort({ createdAt: -1 });

        // Average = sum of ratings / number of reviews
        let total = 0;
        reviews.forEach((review) => {
            total += review.rating;
        });
        const averageRating = reviews.length > 0 ? Number((total / reviews.length).toFixed(2)) : 0;

        res.status(200).json({
            book,
            reviews,
            averageRating,
            reviewCount: reviews.length,
        });
    } catch (error) {
        console.log(error);
        res.status(500).json({ message: "Server error" });
    }
};

// POST /api/books  (admin only)
const createBook = async (req, res) => {
    try {
        const { title, author, description, coverImage, category, publishedYear } = req.body;

        if (!title || !author || !description || !category) {
            return res.status(400).json({ message: "Title, author, description and category are required" });
        }
        if (!categories.includes(category)) {
            return res.status(400).json({ message: "Invalid category" });
        }

        const book = await Book.create({
            title, author, description, coverImage, category, publishedYear,
        });

        res.status(201).json({ message: "Book created", book });
    } catch (error) {
        console.log(error);
        res.status(500).json({ message: "Server error" });
    }
};

// PUT /api/books/:id  (admin only)
const updateBook = async (req, res) => {
    try {
        if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
            return res.status(400).json({ message: "Invalid book ID" });
        }

        const { title, author, description, coverImage, category, publishedYear } = req.body;

        if (!title || !author || !description || !category) {
            return res.status(400).json({ message: "Title, author, description and category are required" });
        }
        if (!categories.includes(category)) {
            return res.status(400).json({ message: "Invalid category" });
        }

        const book = await Book.findByIdAndUpdate(
            req.params.id,
            { title, author, description, coverImage, category, publishedYear },
            { new: true }
        );

        if (!book) {
            return res.status(404).json({ message: "Book not found" });
        }

        res.status(200).json({ message: "Book updated", book });
    } catch (error) {
        console.log(error);
        res.status(500).json({ message: "Server error" });
    }
};

// DELETE /api/books/:id  (admin only)
const deleteBook = async (req, res) => {
    try {
        if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
            return res.status(400).json({ message: "Invalid book ID" });
        }

        const book = await Book.findByIdAndDelete(req.params.id);
        if (!book) {
            return res.status(404).json({ message: "Book not found" });
        }

        // Also remove this book's reviews and reading-list entries
        await Review.deleteMany({ book: req.params.id });
        await ReadingList.deleteMany({ book: req.params.id });

        res.status(200).json({ message: "Book deleted" });
    } catch (error) {
        console.log(error);
        res.status(500).json({ message: "Server error" });
    }
};

module.exports = { getBooks, getBookById, createBook, updateBook, deleteBook };