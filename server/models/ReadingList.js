const mongoose = require("mongoose");

const readingListSchema = new mongoose.Schema(
    {
        user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
        book: { type: mongoose.Schema.Types.ObjectId, ref: "Book", required: true },
        status: { type: String, required: true, enum: ["reading", "read", "wishlist"] },
    },
    { timestamps: true }
);

// A user can have only one entry per book
readingListSchema.index({ user: 1, book: 1 }, { unique: true });

module.exports = mongoose.model("ReadingList", readingListSchema);