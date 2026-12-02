import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { getBooks, deleteBook, getAdminStats, getErrorMessage } from "../services/api";
import PageHeader from "../components/PageHeader";
import LoadingSpinner from "../components/LoadingSpinner";
import ErrorMessage from "../components/ErrorMessage";

const placeholder = "https://placehold.co/300x420/071B2B/B9E4E8?text=No+Cover";

function AdminDashboard() {
    const [books, setBooks] = useState([]);
    const [stats, setStats] = useState({ totalBooks: 0, totalUsers: 0, totalReviews: 0 });
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const loadData = async () => {
        try {
            const booksData = await getBooks({});
            const statsData = await getAdminStats();
            setBooks(booksData);
            setStats(statsData);
        } catch (err) {
            setError(getErrorMessage(err));
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        loadData();
    }, []);

    const handleDelete = async (book) => {
        if (!window.confirm(`Delete "${book.title}"? Its reviews will also be deleted.`)) return;
        try {
            await deleteBook(book._id); // DELETE
            await loadData(); // refresh list and totals
        } catch (err) {
            setError(getErrorMessage(err));
        }
    };

    if (loading) {
        return (
            <>
                <Helmet><title>Admin Dashboard | BRT</title></Helmet>
                <LoadingSpinner text="Loading admin dashboard..." />
            </>
        );
    }

    const statCards = [
        { icon: "📚", label: "Total Books", value: stats.totalBooks },
        { icon: "👥", label: "Total Users", value: stats.totalUsers },
        { icon: "⭐", label: "Total Reviews", value: stats.totalReviews },
    ];

    return (
        <div className="page-enter">
            <Helmet>
                <title>Admin Dashboard | Book Review Tracker</title>
                <meta name="description" content="Manage books, and view totals for books, users and reviews." />
                <meta name="robots" content="noindex" />
            </Helmet>

            <PageHeader title="Admin Dashboard" subtitle="Manage your library and keep an eye on the numbers." />
            <ErrorMessage message={error} />

            {/* Totals */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mb-12">
                {statCards.map((stat) => (
                    <div key={stat.label} className="card card-hover p-6 flex items-center gap-5">
                        <div className="w-14 h-14 rounded-2xl gradient-brand grid place-items-center text-2xl">{stat.icon}</div>
                        <div>
                            <p className="font-display text-4xl font-bold gradient-text">{stat.value}</p>
                            <p className="text-sm text-snow/60">{stat.label}</p>
                        </div>
                    </div>
                ))}
            </div>

            {/* Book management table */}
            <div className="flex flex-wrap justify-between items-center gap-3 mb-5">
                <h2 className="font-display text-2xl font-bold text-white">Manage Books</h2>
                <Link to="/admin/books/new" className="btn btn-primary">+ Add New Book</Link>
            </div>

            <div className="card overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead className="bg-ocean/15 text-xs uppercase tracking-wider text-mist">
                            <tr>
                                <th className="px-5 py-4">Title</th>
                                <th className="px-5 py-4">Author</th>
                                <th className="px-5 py-4">Category</th>
                                <th className="px-5 py-4">Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {books.map((book) => (
                                <tr key={book._id} className="border-t border-mist/10 transition-colors hover:bg-ocean/10">
                                    <td className="px-5 py-4">
                                        <div className="flex items-center gap-3">
                                            <img
                                                src={book.coverImage || placeholder}
                                                alt=""
                                                onError={(e) => { e.target.src = placeholder; }}
                                                className="h-12 w-9 rounded object-cover"
                                            />
                                            <span className="font-semibold text-white">{book.title}</span>
                                        </div>
                                    </td>
                                    <td className="px-5 py-4 text-snow/75">{book.author}</td>
                                    <td className="px-5 py-4"><span className="badge">{book.category}</span></td>
                                    <td className="px-5 py-4 whitespace-nowrap">
                                        <Link to={`/admin/books/${book._id}/edit`} className="btn btn-ghost btn-sm mr-2">Edit</Link>
                                        <button onClick={() => handleDelete(book)} className="btn btn-danger btn-sm">Delete</button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
                {books.length === 0 && <p className="text-snow/50 p-6 text-center">No books found.</p>}
            </div>
        </div>
    );
}

export default AdminDashboard;