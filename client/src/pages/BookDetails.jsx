import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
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

const placeholder = "https://placehold.co/300x420/1B2C2F/ffffff?text=No+Cover";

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
    if (loading) return <LoadingSpinner text="Loading book..." />;
    if (!data) return <ErrorMessage message={error || "Book not found"} />;

    const { book, reviews, averageRating, reviewCount } = data;

    return (
        <div>
            <Link to="/books" className="text-gray-400 underline">← Back to books</Link>
            <ErrorMessage message={error} />

            {/* Book information */}
            <div className="grid md:grid-cols-3 gap-8 mt-4">
                <img
                    src={book.coverImage || placeholder}
                    alt={book.title}
                    onError={(e) => { e.target.src = placeholder; }}
                    className="w-full max-w-xs rounded border border-sand"
                />
                <div className="md:col-span-2">
                    <h1 className="text-3xl font-bold">{book.title}</h1>
                    <p className="text-xl text-gray-300 mb-2">by {book.author}</p>
                    <span className="inline-block bg-sand text-sm px-2 py-0.5 rounded mr-2">{book.category}</span>
                    {book.publishedYear && <span className="text-gray-400">Published: {book.publishedYear}</span>}
                    <div className="my-3">
                        <RatingStars rating={averageRating} count={reviewCount} />
                    </div>
                    <p className="text-gray-200 leading-relaxed">{book.description}</p>
                </div>
            </div>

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
            <h2 className="text-2xl font-bold mt-10 mb-4">Reviews ({reviewCount})</h2>

            {/* Review form / your review */}
            <div className="mb-6">
                {!user && (
                    <p className="text-gray-400">
                        <Link to="/login" className="underline">Login</Link> to write a review or track this book.
                    </p>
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
                <p className="text-gray-400">No reviews yet. Be the first to review this book.</p>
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