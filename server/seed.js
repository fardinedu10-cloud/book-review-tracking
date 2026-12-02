// Run with: npm run seed
// Creates a demo admin and sample books.
// FOR LOCAL UNIVERSITY DEMO ONLY. Change these credentials in a real application.
require("dotenv").config();
const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const User = require("./models/User");
const Book = require("./models/Book");

// Cover from Open Library by ISBN. ?default=false makes a missing cover fail,
// so the frontend shows its "No Cover" placeholder instead of a blank image.
const isbnCover = (isbn) => `https://covers.openlibrary.org/b/isbn/${isbn}-L.jpg?default=false`;

// A simple themed cover with the title written on it (used when no real cover is known)
const textCover = (title, light = false) => {
    const colors = light ? "B9E4E8/071B2B" : "167D8D/EEEEEE";
    const text = encodeURIComponent(title).replace(/%20/g, "+");
    return `https://placehold.co/400x560/${colors}?text=${text}`;
};

const sampleBooks = [
    // ---------- Original 8 books ----------
    {
        title: "Dune",
        author: "Frank Herbert",
        description: "A young noble's family takes control of a desert planet that holds the universe's most valuable resource.",
        coverImage: isbnCover("9780441172719"),
        category: "Sci-Fi",
        publishedYear: 1965,
    },
    {
        title: "The Hobbit",
        author: "J.R.R. Tolkien",
        description: "A quiet hobbit is pulled into a dangerous journey to help a group of dwarves reclaim their home.",
        coverImage: isbnCover("9780547928227"),
        category: "Fantasy",
        publishedYear: 1937,
    },
    {
        title: "Dracula",
        author: "Bram Stoker",
        description: "A group of friends fights to stop an ancient vampire count from spreading terror across England.",
        coverImage: isbnCover("9780141439846"),
        category: "Horror",
        publishedYear: 1897,
    },
    {
        title: "The Great Gatsby",
        author: "F. Scott Fitzgerald",
        description: "A story of wealth, love and illusion in 1920s America, told through a neighbour of a mysterious millionaire.",
        coverImage: isbnCover("9780743273565"),
        category: "Drama",
        publishedYear: 1925,
    },
    {
        title: "And Then There Were None",
        author: "Agatha Christie",
        description: "Ten strangers are invited to an island and begin to disappear one by one.",
        coverImage: isbnCover("9780062073488"),
        category: "Mystery",
        publishedYear: 1939,
    },
    {
        title: "Clean Code",
        author: "Robert C. Martin",
        description: "Practical advice on writing code that is readable, simple and easy to maintain.",
        coverImage: isbnCover("9780132350884"),
        category: "Technology",
        publishedYear: 2008,
    },
    {
        title: "Steve Jobs",
        author: "Walter Isaacson",
        description: "The life and career of the Apple co-founder, based on many interviews with him and the people around him.",
        coverImage: isbnCover("9781451648539"),
        category: "Biography",
        publishedYear: 2011,
    },
    {
        title: "1984",
        author: "George Orwell",
        description: "In a country ruled by constant surveillance, one man secretly starts to question the government.",
        coverImage: isbnCover("9780451524935"),
        category: "Fiction",
        publishedYear: 1949,
    },

    // ---------- Humayun Ahmed ----------
    {
        title: "Nondito Noroke",
        author: "Humayun Ahmed",
        description: "The debut novel of Humayun Ahmed, a warm story set in everyday middle-class Bangladeshi life.",
        coverImage: textCover("Nondito Noroke"),
        category: "Fiction",
        publishedYear: 1972,
    },
    {
        title: "Shankhonil Karagar",
        author: "Humayun Ahmed",
        description: "An early Humayun Ahmed novel that shows his simple style and his eye for ordinary people.",
        coverImage: textCover("Shankhonil Karagar", true),
        category: "Fiction",
        publishedYear: 1973,
    },
    {
        title: "Kothao Keu Nei",
        author: "Humayun Ahmed",
        description: "A touching Bangla story about loneliness and the bonds that form between people.",
        coverImage: textCover("Kothao Keu Nei"),
        category: "Drama",
    },
    {
        title: "Aj Himur Biye",
        author: "Humayun Ahmed",
        description: "A light-hearted Himu story that follows the eccentric hero on the day of his wedding.",
        coverImage: textCover("Aj Himur Biye", true),
        category: "Fiction",
    },
    {
        title: "Debi",
        author: "Humayun Ahmed",
        description: "A popular Humayun Ahmed novel that blends mystery with the supernatural.",
        coverImage: textCover("Debi"),
        category: "Mystery",
    },

    // ---------- Rabindranath Tagore ----------
    {
        title: "Gitanjali",
        author: "Rabindranath Tagore",
        description: "A collection of devotional poems that helped the author win the 1913 Nobel Prize in Literature.",
        coverImage: textCover("Gitanjali", true),
        category: "Other",
        publishedYear: 1910,
    },
    {
        title: "Gora",
        author: "Rabindranath Tagore",
        description: "A young man's strong nationalism is tested by questions of religion, identity and belonging in colonial Bengal.",
        coverImage: textCover("Gora"),
        category: "Fiction",
        publishedYear: 1910,
    },
    {
        title: "Chokher Bali",
        author: "Rabindranath Tagore",
        description: "A young widow enters a household and stirs up love, jealousy and the judgement of society.",
        coverImage: textCover("Chokher Bali", true),
        category: "Drama",
        publishedYear: 1903,
    },
    {
        title: "The Home and the World",
        author: "Rabindranath Tagore",
        description: "A wife is caught between her idealistic husband and a charismatic nationalist during the Swadeshi movement.",
        coverImage: textCover("The Home and the World"),
        category: "Drama",
        publishedYear: 1916,
    },
    {
        title: "Shesher Kobita",
        author: "Rabindranath Tagore",
        description: "A poetic and modern love story that plays with ideas about romance, poetry and choice.",
        coverImage: textCover("Shesher Kobita", true),
        category: "Romance",
        publishedYear: 1929,
    },

    // ---------- Kazi Nazrul Islam ----------
    {
        title: "Agnibina",
        author: "Kazi Nazrul Islam",
        description: "A fiery poetry collection that made the author famous as the Rebel Poet.",
        coverImage: textCover("Agnibina"),
        category: "Other",
        publishedYear: 1922,
    },
    {
        title: "Bisher Bashi",
        author: "Kazi Nazrul Islam",
        description: "A poetry collection of passionate verse about freedom, love and justice.",
        coverImage: textCover("Bisher Bashi", true),
        category: "Other",
        publishedYear: 1924,
    },
    {
        title: "Mrityukshudha",
        author: "Kazi Nazrul Islam",
        description: "A novel about love, society and human struggle by the National Poet of Bangladesh.",
        coverImage: textCover("Mrityukshudha"),
        category: "Drama",
        publishedYear: 1930,
    },
    {
        title: "Bandhan-hara",
        author: "Kazi Nazrul Islam",
        description: "An early novel by the National Poet of Bangladesh, told largely through letters between its characters.",
        coverImage: textCover("Bandhan-hara", true),
        category: "Romance",
        publishedYear: 1927,
    },

    // ---------- More Bengali classics ----------
    {
        title: "Devdas",
        author: "Sarat Chandra Chattopadhyay",
        description: "A tragic love story about a young man whose pride and weakness slowly destroy his life.",
        coverImage: textCover("Devdas"),
        category: "Romance",
        publishedYear: 1917,
    },
    {
        title: "Pather Panchali",
        author: "Bibhutibhushan Bandyopadhyay",
        description: "The story of a poor village family in Bengal, seen through the eyes of the children Apu and Durga.",
        coverImage: textCover("Pather Panchali", true),
        category: "Fiction",
        publishedYear: 1929,
    },
    {
        title: "Lalsalu",
        author: "Syed Waliullah",
        description: "A man uses religion and a village shrine to gain power and wealth over the people around him.",
        coverImage: textCover("Lalsalu"),
        category: "Drama",
        publishedYear: 1948,
    },

    // ---------- Franz Kafka ----------
    {
        title: "The Metamorphosis",
        author: "Franz Kafka",
        description: "A traveling salesman wakes up transformed, and his family struggles to cope with the change.",
        coverImage: isbnCover("9780553213690"),
        category: "Fiction",
        publishedYear: 1915,
    },
    {
        title: "The Trial",
        author: "Franz Kafka",
        description: "A man is arrested and prosecuted by a mysterious court that never tells him his crime.",
        coverImage: isbnCover("9780805209990"),
        category: "Fiction",
        publishedYear: 1925,
    },
    {
        title: "The Castle",
        author: "Franz Kafka",
        description: "A land surveyor tries again and again to reach the authorities of a castle that rules a village.",
        coverImage: isbnCover("9780805211061"),
        category: "Fiction",
        publishedYear: 1926,
    },

    // ---------- Fyodor Dostoevsky ----------
    {
        title: "Crime and Punishment",
        author: "Fyodor Dostoevsky",
        description: "A poor student commits a crime and is slowly crushed by guilt while a sharp investigator closes in.",
        coverImage: isbnCover("9780140449136"),
        category: "Drama",
        publishedYear: 1866,
    },
    {
        title: "The Brothers Karamazov",
        author: "Fyodor Dostoevsky",
        description: "Three brothers and their troubled father are pulled into a murder case that raises deep questions about faith and morality.",
        coverImage: isbnCover("9780374528379"),
        category: "Drama",
        publishedYear: 1880,
    },

    // ---------- World classics and popular books ----------
    {
        title: "Pride and Prejudice",
        author: "Jane Austen",
        description: "Elizabeth Bennet and the proud Mr Darcy must get past first impressions and social pressure.",
        coverImage: isbnCover("9780141439518"),
        category: "Romance",
        publishedYear: 1813,
    },
    {
        title: "Jane Eyre",
        author: "Charlotte Brontë",
        description: "An orphaned governess takes a job at a mysterious house and faces a secret that tests her independence.",
        coverImage: isbnCover("9780141441146"),
        category: "Romance",
        publishedYear: 1847,
    },
    {
        title: "To Kill a Mockingbird",
        author: "Harper Lee",
        description: "A young girl in the American South watches her father defend a man in a case shaped by prejudice.",
        coverImage: isbnCover("9780061120084"),
        category: "Drama",
        publishedYear: 1960,
    },
    {
        title: "Brave New World",
        author: "Aldous Huxley",
        description: "A future society trades freedom for comfort and stability, and one outsider refuses to fit in.",
        coverImage: isbnCover("9780060850524"),
        category: "Sci-Fi",
        publishedYear: 1932,
    },
    {
        title: "Frankenstein",
        author: "Mary Shelley",
        description: "A scientist creates a living being and must face the terrible results of abandoning his creation.",
        coverImage: isbnCover("9780486282114"),
        category: "Horror",
        publishedYear: 1818,
    },
    {
        title: "The Alchemist",
        author: "Paulo Coelho",
        description: "A shepherd boy travels in search of treasure and learns to listen to his dreams.",
        coverImage: isbnCover("9780062315007"),
        category: "Fiction",
        publishedYear: 1988,
    },
    {
        title: "Harry Potter and the Sorcerer's Stone",
        author: "J.K. Rowling",
        description: "An orphan discovers he is a wizard and begins his first year at a school of magic.",
        coverImage: isbnCover("9780590353427"),
        category: "Fantasy",
        publishedYear: 1997,
    },
    {
        title: "Murder on the Orient Express",
        author: "Agatha Christie",
        description: "A famous detective investigates a murder on a snowbound train full of suspects.",
        coverImage: isbnCover("9780062693662"),
        category: "Mystery",
        publishedYear: 1934,
    },
    {
        title: "Gone Girl",
        author: "Gillian Flynn",
        description: "A husband becomes the main suspect when his wife disappears on their wedding anniversary.",
        coverImage: isbnCover("9780307588371"),
        category: "Thriller",
        publishedYear: 2012,
    },
    {
        title: "Sapiens",
        author: "Yuval Noah Harari",
        description: "A sweeping history of humankind, from early hunter-gatherers to the modern world.",
        coverImage: isbnCover("9780062316110"),
        category: "History",
        publishedYear: 2011,
    },
    {
        title: "Atomic Habits",
        author: "James Clear",
        description: "A practical guide to building good habits and breaking bad ones through small daily changes.",
        coverImage: isbnCover("9780735211292"),
        category: "Self-Help",
        publishedYear: 2018,
    },
    {
        title: "Man's Search for Meaning",
        author: "Viktor E. Frankl",
        description: "A psychiatrist reflects on surviving the concentration camps and how people find purpose in suffering.",
        coverImage: isbnCover("9780807014271"),
        category: "Self-Help",
        publishedYear: 1946,
    },
    {
        title: "The Diary of a Young Girl",
        author: "Anne Frank",
        description: "The diary of a Jewish teenager hiding with her family in Amsterdam during the Second World War.",
        coverImage: isbnCover("9780553296983"),
        category: "Biography",
        publishedYear: 1947,
    },
    {
        title: "The Pragmatic Programmer",
        author: "Andrew Hunt and David Thomas",
        description: "Down-to-earth advice that helps developers write better code and grow in their careers.",
        coverImage: isbnCover("9780135957059"),
        category: "Technology",
        publishedYear: 1999,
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

        // Add each book only if a book with the same title and author does not exist yet
        let addedCount = 0;
        for (const book of sampleBooks) {
            const exists = await Book.findOne({ title: book.title, author: book.author });
            if (!exists) {
                await Book.create(book);
                addedCount++;
            }
        }
        console.log(`${addedCount} new books added, ${sampleBooks.length - addedCount} already existed`);

        process.exit(0);
    } catch (error) {
        console.log("Seed failed:", error.message);
        process.exit(1);
    }
};

seed();