import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { getBooks, getErrorMessage } from "../services/api";
import { useAuth } from "../context/AuthContext";
import SearchBar from "../components/SearchBar";
import BookGrid from "../components/BookGrid";
import LoadingSpinner from "../components/LoadingSpinner";
import ErrorMessage from "../components/ErrorMessage";

function Home() {
    const [search, setSearch] = useState("");
    const [category, setCategory] = useState("All");
    const [recentBooks, setRecentBooks] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const { user } = useAuth();
    const navigate = useNavigate();

    // Load the 4 newest books
    useEffect(() => {
        const loadBooks = async () => {
            try {
                const data = await getBooks({});
                setRecentBooks(data.slice(0, 4));
            } catch (err) {
                setError(getErrorMessage(err));
            } finally {
                setLoading(false);
            }
        };
        loadBooks();
    }, []);

    // Go to the Books page with the search values in the URL
    const handleSearch = () => {
        navigate(`/books?search=${encodeURIComponent(search)}&category=${encodeURIComponent(category)}`);
    };

    return (
        <div>
            <section className="bg-forest border border-sand rounded p-8 text-center mb-10">
                <h1 className="text-4xl font-bold mb-3">Book Review & Read Tracker</h1>
                <p className="text-gray-300 mb-6">
                    Discover books, share your reviews and keep track of what you are reading.
                </p>

                <div className="max-w-2xl mx-auto mb-6">
                    <SearchBar
                        search={search}
                        setSearch={setSearch}
                        category={category}
                        setCategory={setCategory}
                        onSubmit={handleSearch}
                    />
                </div>

                {!user && (
                    <div className="flex justify-center gap-4">
                        <Link to="/login" className="bg-night border border-sand rounded px-5 py-2 hover:bg-sand">Login</Link>
                        <Link to="/register" className="bg-night border border-sand rounded px-5 py-2 hover:bg-sand">Register</Link>
                    </div>
                )}
            </section>

            <h2 className="text-2xl font-bold mb-4">Recently Added</h2>
            <ErrorMessage message={error} />
            {loading ? <LoadingSpinner text="Loading books..." /> : <BookGrid books={recentBooks} />}
        </div>
    );
}

export default Home;