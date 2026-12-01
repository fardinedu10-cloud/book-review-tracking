const mongoose = require("mongoose");

// The only allowed categories
const categories = [
    "Fiction", "Sci-Fi", "Fantasy", "Horror", "Drama", "Romance", "Mystery",
    "Thriller", "Biography", "History", "Self-Help", "Technology", "Other",
];

const bookSchema = new mongoose.Schema(
    {
        title: { type: String, required: true, trim: true },
        author: { type: String, required: true, trim: true },
        description: { type: String, required: true },
        coverImage: { type: String, default: "" },
        category: { type: String, required: true, enum: categories },
        publishedYear: { type: Number },
    },
    { timestamps: true }
);

module.exports = mongoose.model("Book", bookSchema);
module.exports.categories = categories;