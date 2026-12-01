// Run with: npm run seed
// Creates a demo admin and some sample books.
// FOR LOCAL UNIVERSITY DEMO ONLY. Change these credentials in a real application.
require("dotenv").config();
const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const User = require("./models/User");
const Book = require("./models/Book");

const sampleBooks = [
    {
        title: "Dune",
        author: "Frank Herbert",
        description: "A young noble's family takes control of a desert planet that holds the universe's most valuable resource.",
        coverImage: "https://covers.openlibrary.org/b/isbn/9780441172719-L.jpg",
        category: "Sci-Fi",
        publishedYear: 1965,
    },
    {
        title: "The Hobbit",
        author: "J.R.R. Tolkien",
        description: "A quiet hobbit is pulled into a dangerous journey to help a group of dwarves reclaim their home.",
        coverImage: "https://covers.openlibrary.org/b/isbn/9780547928227-L.jpg",
        category: "Fantasy",
        publishedYear: 1937,
    },
    {
        title: "Dracula",
        author: "Bram Stoker",
        description: "A group of friends fights to stop an ancient vampire count from spreading terror across England.",
        coverImage: "https://covers.openlibrary.org/b/isbn/9780141439846-L.jpg",
        category: "Horror",
        publishedYear: 1897,
    },
    {
        title: "The Great Gatsby",
        author: "F. Scott Fitzgerald",
        description: "A story of wealth, love and illusion in 1920s America, told through a neighbour of a mysterious millionaire.",
        coverImage: "https://covers.openlibrary.org/b/isbn/9780743273565-L.jpg",
        category: "Drama",
        publishedYear: 1925,
    },
    {
        title: "And Then There Were None",
        author: "Agatha Christie",
        description: "Ten strangers are invited to an island and begin to disappear one by one.",
        coverImage: "https://covers.openlibrary.org/b/isbn/9780062073488-L.jpg",
        category: "Mystery",
        publishedYear: 1939,
    },
    {
        title: "Clean Code",
        author: "Robert C. Martin",
        description: "Practical advice on writing code that is readable, simple and easy to maintain.",
        coverImage: "https://covers.openlibrary.org/b/isbn/9780132350884-L.jpg",
        category: "Technology",
        publishedYear: 2008,
    },
    {
        title: "Steve Jobs",
        author: "Walter Isaacson",
        description: "The life and career of the Apple co-founder, based on many interviews with him and the people around him.",
        coverImage: "https://covers.openlibrary.org/b/isbn/9781451648539-L.jpg",
        category: "Biography",
        publishedYear: 2011,
    },
    {
        title: "1984",
        author: "George Orwell",
        description: "In a country ruled by constant surveillance, one man secretly starts to question the government.",
        coverImage: "https://covers.openlibrary.org/b/isbn/9780451524935-L.jpg",
        category: "Fiction",
        publishedYear: 1949,
    },
];

const seed = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log("Connected to MongoDB");

        // Create the admin only if it does not exist yet
        const adminExists = await User.findOne({ email: "admin@example.com" });
        if (!adminExists) {
            const hashedPassword = await bcrypt.hash("Admin123", 10);
            await User.create({
                name: "Admin",
                email: "admin@example.com",
                password: hashedPassword,
                role: "admin",
            });
            console.log("Admin created: admin@example.com / Admin123");
        } else {
            console.log("Admin already exists, skipping");
        }

        // Add sample books only if the books collection is empty
        const bookCount = await Book.countDocuments();
        if (bookCount === 0) {
            await Book.insertMany(sampleBooks);
            console.log(`${sampleBooks.length} sample books added`);
        } else {
            console.log("Books already exist, skipping");
        }

        process.exit(0);
    } catch (error) {
        console.log("Seed failed:", error.message);
        process.exit(1);
    }
};

seed();