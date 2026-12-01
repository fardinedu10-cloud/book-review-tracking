import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
    getReadingList, updateReadingStatus, removeFromReadingList, getErrorMessage,
} from "../services/api";
import { STATUS_LABELS } from "../constants";
import LoadingSpinner from "../components/LoadingSpinner";
import ErrorMessage from "../components/ErrorMessage";

const placeholder = "https://placehold.co/300x420/1B2C2F/ffffff?text=No+Cover";

function Dashboard() {
    const [entries, setEntries] = useState([]);
    const [activeTab, setActiveTab] = useState("reading");
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const loadList = async () => {
        try {
            const data = await getReadingList();
            setEntries(data);
        } catch (err) {
            setError(getErrorMessage(err));
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        loadList();
    }, []);

    const handleChangeStatus = async (entryId, newStatus) => {
        try {
            await updateReadingStatus(entryId, newStatus); // UPDATE
            await loadList();
        } catch (err) {
            setError(getErrorMessage(err));
        }
    };

    const handleRemove = async (entryId) => {
        if (!window.confirm("Remove this book from your list?")) return;
        try {
            await removeFromReadingList(entryId); // DELETE
            await loadList();
        } catch (err) {
            setError(getErrorMessage(err));
        }
    };

    // Only show books of the selected tab
    const visibleEntries = entries.filter((entry) => entry.status === activeTab && entry.book);

    if (loading) return <LoadingSpinner text="Loading your tracker..." />;

    return (
        <div>
            <h1 className="text-3xl font-bold mb-6">My Reading Tracker</h1>
            <ErrorMessage message={error} />

            {/* Tabs */}
            <div className="flex flex-wrap gap-3 mb-6">
                {Object.keys(STATUS_LABELS).map((status) => (
                    <button
                        key={status}
                        onClick={() => setActiveTab(status)}
                        className={`border border-sand rounded px-4 py-2 ${activeTab === status ? "bg-sand" : "bg-night hover:bg-sand"
                            }`}
                    >
                        {STATUS_LABELS[status]} ({entries.filter((e) => e.status === status).length})
                    </button>
                ))}
            </div>

            {visibleEntries.length === 0 ? (
                <p className="text-gray-400">You haven't added any books here yet.</p>
            ) : (
                <div className="grid gap-4 sm:grid-cols-2">
                    {visibleEntries.map((entry) => (
                        <div key={entry._id} className="bg-panel border border-sand rounded p-4 flex gap-4">
                            <img
                                src={entry.book.coverImage || placeholder}
                                alt={entry.book.title}
                                onError={(e) => { e.target.src = placeholder; }}
                                className="w-20 h-28 object-cover rounded"
                            />
                            <div className="flex-1">
                                <Link to={`/books/${entry.book._id}`} className="font-bold text-lg hover:underline">
                                    {entry.book.title}
                                </Link>
                                <p className="text-gray-300">{entry.book.author}</p>
                                <p className="text-sm text-gray-400 mb-2">Status: {STATUS_LABELS[entry.status]}</p>

                                <select
                                    value={entry.status}
                                    onChange={(e) => handleChangeStatus(entry._id, e.target.value)}
                                    className="bg-ink border border-sand rounded px-2 py-1 mr-2"
                                >
                                    {Object.keys(STATUS_LABELS).map((status) => (
                                        <option key={status} value={status}>{STATUS_LABELS[status]}</option>
                                    ))}
                                </select>
                                <button
                                    onClick={() => handleRemove(entry._id)}
                                    className="bg-night border border-sand rounded px-3 py-1 hover:bg-sand"
                                >
                                    Remove
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}

export default Dashboard;