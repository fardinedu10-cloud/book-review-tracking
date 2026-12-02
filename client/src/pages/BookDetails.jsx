import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import {
    getBook, createReview, updateReview, deleteReview,
    getReadingList, setReadingStatus, removeFromReadingList, getErrorMessage,
} from "../services/api";
import { useAuth } from "../context/AuthContext";
import RatingStars from "../components/RatingStars";
import ReviewCard from "../components/ReviewCard";
import ReviewForm from "../components/ReviewForm";
import ReadingStatusSelector from "../components/ReadingStatusSelector";
import LoadingSpinner from "../components/LoadingSpinner";
import ErrorMessage from "../components/ErrorMessage";

const placeholder = "https://placehold.co/300x420/071B2B/B9E4E8?text=No+Cover";

function BookDetails() {
    const { id } = useParams();
    const { user } = useAuth();

    const [data, setData] = useState(null); // { book, reviews, averageRating, reviewCount }
    const [readingEntry, setReadingEntry] = useState(null);
    const [editing, setEditing] = useState(false);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    // Only normal logged-in users can review and track books
    const isNormalUser = user && user.role === "user";

    // ----- Loading data -----
    const loadBook = async () => {
        try {
            const result = await getBook(id);
            setData(result);
        } catch (err) {
            setError(getErrorMessage(err));
        } finally {
            setLoading(false);
        }
    };

    const loadReadingEntry = async () => {
        if (!isNormalUser) return;
        try {
            const list = await getReadingList();
            const found = list.find((item) => item.book && item.book._id === id);
            setReadingEntry(found || null);
        } catch (err) {
            setError(getErrorMessage(err));
        }
    };

    useEffect(() => {
        loadBook();
    }, [id]);

    useEffect(() => {
        loadReadingEntry();
    }, [id, user]);

    // ----- Review actions -----
    const myReview = data && user ? data.reviews.find((r) => r.user && r.user._id === user.id) : null;

    const handleSubmitReview = async (rating, comment) => {
        if (myReview) {
            await updateReview(myReview._id, { rating, comment }); // edit
        } else {
            await createReview(id, { rating, comment }); // create
        }
        setEditing(false);
        await loadBook();
    };

    const handleDeleteReview = async () => {
        if (!window.confirm("Delete your review?")) return;
        try {
            await deleteReview(myReview._id);
            await loadBook();
        } catch (err) {
            setError(getErrorMessage(err));
        }
    };

    // ----- Reading tracker actions -----
    const handleStatusChange = async (status) => {
        try {
            await setReadingStatus(id, status);
            await loadReadingEntry();
        } catch (err) {
            setError(getErrorMessage(err));
        }
    };

    const handleRemoveStatus = async () => {
        try {
            await removeFromReadingList(readingEntry._id);
            setReadingEntry(null);
        } catch (err) {
            setError(getErrorMessage(err));
        }
    };

    // ----- Display -----
    if (loading) {
        return (
            <>
                <Helmet><title>Loading book... | BRT</title></Helmet>
                <LoadingSpinner text="Loading book..." />
            </>
        );
    }

    if (!data) {
        return (
            <>
                <Helmet><title>Book not found | BRT</title></Helmet>
                <ErrorMessage message={error || "Book not found"} />
            </>
        );
    }

    const { book, reviews, averageRating, reviewCount } = data;

    return (
        <div className="page-enter">
            <Helmet>
                <title>{`${book.title} by ${book.author} | Book Review Tracker`}</title>
                <meta name="description" content={book.description.slice(0, 150)} />
                <meta property="og:title" content={`${book.title} by ${book.author}`} />
                {book.coverImage && <meta property="og:image" content={book.coverImage} />}
            </Helmet>

            <Link to="/books" className="group inline-flex items-center gap-2 text-sm text-snow/60 hover:text-mist transition-colors">
                <span className="transition-transform duration-300 group-hover:-translate-x-1">←</span>
                Back to books
            </Link>

            <ErrorMessage message={error} />

            {/* Book information */}
            <section className="card relative overflow-hidden mt-4 p-6 md:p-10 grid md:grid-cols-[300px_1fr] gap-8 md:gap-12">
                <div className="pointer-events-none absolute -top-20 -right-20 h-72 w-72 rounded-full bg-ocean/25 blur-3xl" />

                <div className="relative">
                    <img
                        src={book.coverImage || placeholder}
                        alt={book.title}
                        onError={(e) => { e.target.src = placeholder; }}
                        className="w-full max-w-[300px] mx-auto rounded-2xl border border-mist/15 shadow-2xl shadow-black/50 transition-transform duration-500 hover:scale-[1.03] hover:-rotate-1"
                    />
                </div>

                <div className="relative">
                    <div className="flex flex-wrap gap-2">
                        <span className="badge">{book.category}</span>
                        {book.publishedYear && <span className="badge-muted">Published {book.publishedYear}</span>}
                    </div>
                    <h1 className="font-display text-3xl md:text-5xl font-bold text-white mt-4 leading-tight">{book.title}</h1>
                    <p className="text-lg text-mist mt-2">by {book.author}</p>
                    <div className="mt-5">
                        <RatingStars rating={averageRating} count={reviewCount} size="text-2xl" />
                    </div>
                    <p className="mt-6 text-snow/80 leading-relaxed">{book.description}</p>
                </div>
            </section>

            {/* Reading tracker (normal users only) */}
            {isNormalUser && (
                <div className="mt-8">
                    <ReadingStatusSelector
                        currentStatus={readingEntry ? readingEntry.status : null}
                        onChange={handleStatusChange}
                        onRemove={handleRemoveStatus}
                    />
                </div>
            )}

            {/* Reviews */}
            <div className="flex items-center gap-3 mt-14 mb-6">
                <h2 className="font-display text-2xl md:text-3xl font-bold text-white">Reviews</h2>
                <span className="badge">{reviewCount}</span>
            </div>

            {/* Review form / your review */}
            <div className="mb-6">
                {!user && (
                    <div className="card p-6 text-center text-snow/70">
                        <Link to="/login" className="text-mist underline underline-offset-4 hover:text-white">Login</Link>{" "}
                        to write a review or track this book.
                    </div>
                )}

                {isNormalUser && !myReview && <ReviewForm onSubmit={handleSubmitReview} />}

                {isNormalUser && myReview && editing && (
                    <ReviewForm
                        existingReview={myReview}
                        onSubmit={handleSubmitReview}
                        onCancel={() => setEditing(false)}
                    />
                )}
            </div>

            {reviews.length === 0 ? (
                <div className="card py-12 text-center">
                    <p className="text-4xl mb-2">💬</p>
                    <p className="text-snow/60">No reviews yet. Be the first to review this book.</p>
                </div>
            ) : (
                <div className="space-y-4">
                    {reviews.map((review) => {
                        const isOwner = user && review.user && review.user._id === user.id;
                        // Hide the owner's card while they are editing it
                        if (isOwner && editing) return null;
                        return (
                            <ReviewCard
                                key={review._id}
                                review={review}
                                isOwner={isOwner}
                                onEdit={() => setEditing(true)}
                                onDelete={handleDeleteReview}
                            />
                        );
                    })}
                </div>
            )}
        </div>
    );
}

export default BookDetails;