const mongoose = require("mongoose");
const ReadingList = require("../models/ReadingList");
const Book = require("../models/Book");

const validStatuses = ["reading", "read", "wishlist"];

// POST /api/reading-list  -> add a book, or update the status if it already exists
const addOrUpdateStatus = async (req, res) => {
    try {
        const { bookId, status } = req.body;

        if (!bookId || !mongoose.Types.ObjectId.isValid(bookId)) {
            return res.status(400).json({ message: "Valid bookId is required" });
        }
        if (!validStatuses.includes(status)) {
            return res.status(400).json({ message: "Status must be reading, read or wishlist" });
        }

        const book = await Book.findById(bookId);
        if (!book) {
            return res.status(404).json({ message: "Book not found" });
        }

        // upsert = update if found, otherwise create (so no duplicates)
        const entry = await ReadingList.findOneAndUpdate(
            { user: req.user._id, book: bookId },
            { status },
            { new: true, upsert: true, setDefaultsOnInsert: true }
        );

        res.status(200).json({ message: "Reading list updated", entry });
    } catch (error) {
        console.log(error);
        res.status(500).json({ message: "Server error" });
    }
};

// GET /api/reading-list?status=reading   (status is optional)
const getMyReadingList = async (req, res) => {
    try {
        // Always filter by the logged-in user, so nobody sees another user's list
        const filter = { user: req.user._id };

        if (req.query.status) {
            if (!validStatuses.includes(req.query.status)) {
                return res.status(400).json({ message: "Invalid status" });
            }
            filter.status = req.query.status;
        }

        const entries = await ReadingList.find(filter)
            .populate("book")
            .sort({ updatedAt: -1 });

        res.status(200).json(entries);
    } catch (error) {
        console.log(error);
        res.status(500).json({ message: "Server error" });
    }
};

// PUT /api/reading-list/:id
const updateStatus = async (req, res) => {
    try {
        if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
            return res.status(400).json({ message: "Invalid ID" });
        }
        if (!validStatuses.includes(req.body.status)) {
            return res.status(400).json({ message: "Status must be reading, read or wishlist" });
        }

        const entry = await ReadingList.findById(req.params.id);
        if (!entry) {
            return res.status(404).json({ message: "Reading list entry not found" });
        }
        if (entry.user.toString() !== req.user._id.toString()) {
            return res.status(403).json({ message: "Not your reading list entry" });
        }

        entry.status = req.body.status;
        await entry.save();

        res.status(200).json({ message: "Status updated", entry });
    } catch (error) {
        console.log(error);
        res.status(500).json({ message: "Server error" });
    }
};

// DELETE /api/reading-list/:id
const removeFromList = async (req, res) => {
    try {
        if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
            return res.status(400).json({ message: "Invalid ID" });
        }

        const entry = await ReadingList.findById(req.params.id);
        if (!entry) {
            return res.status(404).json({ message: "Reading list entry not found" });
        }
        if (entry.user.toString() !== req.user._id.toString()) {
            return res.status(403).json({ message: "Not your reading list entry" });
        }

        await entry.deleteOne();
        res.status(200).json({ message: "Removed from reading list" });
    } catch (error) {
        console.log(error);
        res.status(500).json({ message: "Server error" });
    }
};

module.exports = { addOrUpdateStatus, getMyReadingList, updateStatus, removeFromList };