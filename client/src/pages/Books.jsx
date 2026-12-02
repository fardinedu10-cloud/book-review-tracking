import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { getBooks, getErrorMessage } from "../services/api";
import SearchBar from "../components/SearchBar";
import BookGrid from "../components/BookGrid";
import PageHeader from "../components/PageHeader";
import LoadingSpinner from "../components/LoadingSpinner";
import ErrorMessage from "../components/ErrorMessage";

function Books() {
    // Home page can send ?search=...&category=... in the URL
    const [searchParams] = useSearchParams();
    const [search, setSearch] = useState(searchParams.get("search") || "");
    const [category, setCategory] = useState(searchParams.get("category") || "All");
    const [books, setBooks] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    // Fetch books whenever search or category changes
    useEffect(() => {
        const loadBooks = async () => {
            try {
                setLoading(true);
                setError("");
                const data = await getBooks({ search, category });
                setBooks(data);
            } catch (err) {
                setError(getErrorMessage(err));
            } finally {
                setLoading(false);
            }
        };
        loadBooks();
    }, [search, category]);

    return (
        <div className="page-enter">
            <Helmet>
                <title>Browse Books | BRT</title>
                <meta
                    name="description"
                    content="Search and filter all books by title, author or category, and read reviews from other readers."
                />
            </Helmet>

            <PageHeader title="All Books" subtitle="Search by title or author, or filter by category." />

            <div className="mb-8">
                <SearchBar
                    search={search}
                    setSearch={setSearch}
                    category={category}
                    setCategory={setCategory}
                />
            </div>

            <ErrorMessage message={error} />

            {loading ? (
                <LoadingSpinner text="Loading books..." />
            ) : (
                <>
                    <p className="mb-5 text-sm text-snow/50">
                        {books.length} {books.length === 1 ? "book" : "books"} found
                    </p>
                    <BookGrid books={books} />
                </>
            )}
        </div>
    );
}

export default Books;