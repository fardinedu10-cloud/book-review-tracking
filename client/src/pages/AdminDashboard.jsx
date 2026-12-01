import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getBooks, deleteBook, getAdminStats, getErrorMessage } from "../services/api";
import LoadingSpinner from "../components/LoadingSpinner";
import ErrorMessage from "../components/ErrorMessage";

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

    if (loading) return <LoadingSpinner text="Loading admin dashboard..." />;

    const statBox = "bg-night border border-sand rounded p-4 text-center";

    return (
        <div>
            <h1 className="text-3xl font-bold mb-6">Admin Dashboard</h1>
            <ErrorMessage message={error} />

            {/* Totals */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
                <div className={statBox}>
                    <p className="text-3xl font-bold">{stats.totalBooks}</p>
                    <p className="text-gray-300">Total Books</p>
                </div>
                <div className={statBox}>
                    <p className="text-3xl font-bold">{stats.totalUsers}</p>
                    <p className="text-gray-300">Total Users</p>
                </div>
                <div className={statBox}>
                    <p className="text-3xl font-bold">{stats.totalReviews}</p>
                    <p className="text-gray-300">Total Reviews</p>
                </div>
            </div>

            {/* Book management table */}
            <div className="flex justify-between items-center mb-4">
                <h2 className="text-2xl font-bold">Manage Books</h2>
                <Link to="/admin/books/new" className="bg-night border border-sand rounded px-4 py-2 hover:bg-sand">
                    + Add New Book
                </Link>
            </div>

            <div className="overflow-x-auto">
                <table className="w-full bg-panel border border-sand rounded text-left">
                    <thead className="bg-forest">
                        <tr>
                            <th className="p-3">Title</th>
                            <th className="p-3">Author</th>
                            <th className="p-3">Category</th>
                            <th className="p-3">Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {books.map((book) => (
                            <tr key={book._id} className="border-t border-sand">
                                <td className="p-3">{book.title}</td>
                                <td className="p-3">{book.author}</td>
                                <td className="p-3">{book.category}</td>
                                <td className="p-3 whitespace-nowrap">
                                    <Link
                                        to={`/admin/books/${book._id}/edit`}
                                        className="bg-night border border-sand rounded px-3 py-1 mr-2 hover:bg-sand"
                                    >
                                        Edit
                                    </Link>
                                    <button
                                        onClick={() => handleDelete(book)}
                                        className="bg-night border border-sand rounded px-3 py-1 hover:bg-sand"
                                    >
                                        Delete
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
                {books.length === 0 && <p className="text-gray-400 p-4">No books found.</p>}
            </div>
        </div>
    );
}

export default AdminDashboard;