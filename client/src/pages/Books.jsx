import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { getBooks, getErrorMessage } from "../services/api";
import SearchBar from "../components/SearchBar";
import BookGrid from "../components/BookGrid";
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
        <div>
            <h1 className="text-3xl font-bold mb-4">All Books</h1>
            <div className="mb-6">
                <SearchBar
                    search={search}
                    setSearch={setSearch}
                    category={category}
                    setCategory={setCategory}
                />
            </div>

            <ErrorMessage message={error} />
            {loading ? <LoadingSpinner text="Loading books..." /> : <BookGrid books={books} />}
        </div>
    );
}

export default Books;