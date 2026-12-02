import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { getBooks, getErrorMessage } from "../services/api";
import { useAuth } from "../context/AuthContext";
import { CATEGORIES } from "../constants";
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

    const features = [
        { icon: "🔎", title: "Discover", text: "Search by title or author and filter by category to find your next read." },
        { icon: "⭐", title: "Review", text: "Rate books from 1 to 5 and share your thoughts with other readers." },
        { icon: "📖", title: "Track", text: "Keep books in Reading, Read or Reading Later lists in your own tracker." },
    ];

    return (
        <div className="page-enter space-y-16">
            <Helmet>
                <title>Home | BRT</title>
                <meta
                    name="description"
                    content="Discover books, read and write reviews, and track your reading with Book Review & Read Tracker."
                />
            </Helmet>

            {/* Hero */}
            <section className="card relative overflow-hidden px-6 py-16 md:py-24 text-center">
                <div className="pointer-events-none absolute -top-24 -left-24 h-72 w-72 rounded-full bg-ocean/30 blur-3xl animate-float" />
                <div className="pointer-events-none absolute -bottom-24 -right-16 h-80 w-80 rounded-full bg-mist/15 blur-3xl animate-float" style={{ animationDelay: "2s" }} />

                <div className="relative">
                    <span className="badge mb-6">📚 Your personal reading universe</span>
                    <h1 className="font-display text-4xl md:text-6xl font-extrabold leading-tight text-white">
                        Discover, review &amp; track <br className="hidden md:block" />
                        {/* <span className="gradient-text">every book you love</span> */}
                    </h1>
                    <p className="mt-6 max-w-2xl mx-auto text-lg text-snow/70">
                        Browse Library . Share Reviews . Keep Reading Tracking
                    </p>

                    <div className="max-w-2xl mx-auto mt-10">
                        <SearchBar
                            search={search}
                            setSearch={setSearch}
                            category={category}
                            setCategory={setCategory}
                            onSubmit={handleSearch}
                        />
                    </div>

                    {!user && (
                        <div className="mt-8 flex flex-wrap justify-center gap-4">
                            <Link to="/register" className="btn btn-primary">Get Started</Link>
                            <Link to="/login" className="btn btn-ghost">Login</Link>
                        </div>
                    )}
                </div>
            </section>

            {/* Category chips */}
            <section>
                <h2 className="font-display text-2xl font-bold text-white mb-4">Browse by category</h2>
                <div className="flex flex-wrap gap-3">
                    {CATEGORIES.map((cat) => (
                        <Link
                            key={cat}
                            to={`/books?category=${encodeURIComponent(cat)}`}
                            className="rounded-full border border-mist/20 bg-mist/5 px-4 py-2 text-sm text-snow/80 transition-all duration-300 hover:-translate-y-1 hover:border-ocean hover:bg-ocean/25 hover:text-white hover:shadow-lg hover:shadow-ocean/20"
                        >
                            {cat}
                        </Link>
                    ))}
                </div>
            </section>

            {/* Recent books */}
            <section>
                <div className="flex items-end justify-between mb-6">
                    <h2 className="font-display text-2xl md:text-3xl font-bold text-white">Recently Added</h2>
                    <Link to="/books" className="group text-sm text-mist hover:text-white transition-colors">
                        View all <span className="inline-block transition-transform group-hover:translate-x-1">→</span>
                    </Link>
                </div>
                <ErrorMessage message={error} />
                {loading ? <LoadingSpinner text="Loading books..." /> : <BookGrid books={recentBooks} />}
            </section>

            {/* Features */}
            <section className="grid gap-6 md:grid-cols-3">
                {features.map((feature) => (
                    <div key={feature.title} className="card card-hover p-7">
                        <div className="w-12 h-12 rounded-xl gradient-brand grid place-items-center text-2xl mb-4">
                            {feature.icon}
                        </div>
                        <h3 className="font-display text-xl font-bold text-white">{feature.title}</h3>
                        <p className="mt-2 text-snow/65 leading-relaxed">{feature.text}</p>
                    </div>
                ))}
            </section>
        </div>
    );
}

export default Home;