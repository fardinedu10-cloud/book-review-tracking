import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import {
    getReadingList, updateReadingStatus, removeFromReadingList, getErrorMessage,
} from "../services/api";
import { STATUS_LABELS } from "../constants";
import PageHeader from "../components/PageHeader";
import LoadingSpinner from "../components/LoadingSpinner";
import ErrorMessage from "../components/ErrorMessage";

const placeholder = "https://placehold.co/300x420/071B2B/B9E4E8?text=No+Cover";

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

    if (loading) {
        return (
            <>
                <Helmet><title>My Reading Tracker | Book Review Tracker</title></Helmet>
                <LoadingSpinner text="Loading your tracker..." />
            </>
        );
    }

    return (
        <div className="page-enter">
            <Helmet>
                <title>My Reading Tracker | BRT</title>
                <meta name="description" content="Your personal reading tracker: books you are reading, have read, or want to read later." />
            </Helmet>

            <PageHeader title="My Reading Tracker" subtitle="Everything you are reading, have read, or want to read." />
            <ErrorMessage message={error} />

            {/* Tabs */}
            <div className="inline-flex flex-wrap gap-2 rounded-2xl border border-mist/10 bg-mist/5 p-1.5 mb-8">
                {Object.keys(STATUS_LABELS).map((status) => (
                    <button
                        key={status}
                        onClick={() => setActiveTab(status)}
                        className={`rounded-xl px-5 py-2.5 text-sm font-semibold transition-all duration-300 ${activeTab === status
                                ? "gradient-brand text-abyss shadow-lg shadow-ocean/30"
                                : "text-snow/70 hover:bg-ocean/20 hover:text-white"
                            }`}
                    >
                        {STATUS_LABELS[status]}{" "}
                        <span className="opacity-70">({entries.filter((e) => e.status === status).length})</span>
                    </button>
                ))}
            </div>

            {visibleEntries.length === 0 ? (
                <div className="card py-16 text-center">
                    <p className="text-5xl mb-3">📚</p>
                    <p className="text-snow/60">You haven't added any books here yet.</p>
                    <Link to="/books" className="btn btn-primary mt-6">Browse Books</Link>
                </div>
            ) : (
                <div className="grid gap-5 md:grid-cols-2">
                    {visibleEntries.map((entry) => (
                        <div key={entry._id} className="group card card-hover p-4 flex gap-5">
                            <div className="w-24 h-36 shrink-0 overflow-hidden rounded-xl">
                                <img
                                    src={entry.book.coverImage || placeholder}
                                    alt={entry.book.title}
                                    onError={(e) => { e.target.src = placeholder; }}
                                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                                />
                            </div>

                            <div className="flex-1 min-w-0">
                                <Link
                                    to={`/books/${entry.book._id}`}
                                    className="font-display text-lg font-bold text-white hover:text-mist transition-colors line-clamp-2"
                                >
                                    {entry.book.title}
                                </Link>
                                <p className="text-sm text-mist/80">{entry.book.author}</p>
                                <p className="text-xs text-snow/50 mt-1 mb-3">Status: {STATUS_LABELS[entry.status]}</p>

                                <div className="flex flex-wrap items-center gap-2">
                                    <select
                                        value={entry.status}
                                        onChange={(e) => handleChangeStatus(entry._id, e.target.value)}
                                        className="input !w-auto !py-1.5 !text-sm cursor-pointer"
                                    >
                                        {Object.keys(STATUS_LABELS).map((status) => (
                                            <option key={status} value={status}>{STATUS_LABELS[status]}</option>
                                        ))}
                                    </select>
                                    <button onClick={() => handleRemove(entry._id)} className="btn btn-danger btn-sm">
                                        Remove
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}

export default Dashboard;