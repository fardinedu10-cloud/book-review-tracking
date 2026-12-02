import { useState } from "react";
import { getErrorMessage } from "../services/api";
import ErrorMessage from "./ErrorMessage";

// Used for both writing a new review and editing an existing one
function ReviewForm({ existingReview, onSubmit, onCancel }) {
    const [rating, setRating] = useState(existingReview ? existingReview.rating : 0);
    const [hoverRating, setHoverRating] = useState(0); // for the hover preview only
    const [comment, setComment] = useState(existingReview ? existingReview.comment : "");
    const [error, setError] = useState("");
    const [saving, setSaving] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");

        if (rating < 1) {
            setError("Please choose a rating from 1 to 5");
            return;
        }
        if (!comment.trim()) {
            setError("Please write a comment");
            return;
        }

        try {
            setSaving(true);
            await onSubmit(rating, comment);
        } catch (err) {
            setError(getErrorMessage(err));
        } finally {
            setSaving(false);
        }
    };

    const activeStars = hoverRating || rating;

    return (
        <form onSubmit={handleSubmit} className="card p-6 space-y-4">
            <h3 className="font-display text-xl font-bold text-white">
                {existingReview ? "Edit Your Review" : "Write a Review"}
            </h3>
            <ErrorMessage message={error} />

            {/* Rating selector */}
            <div>
                <label className="label">Your rating</label>
                <div className="flex items-center gap-1" onMouseLeave={() => setHoverRating(0)}>
                    {[1, 2, 3, 4, 5].map((star) => (
                        <button
                            type="button"
                            key={star}
                            onClick={() => setRating(star)}
                            onMouseEnter={() => setHoverRating(star)}
                            className={`text-4xl leading-none transition-all duration-200 hover:scale-125 ${star <= activeStars ? "text-amber-400 drop-shadow-[0_0_8px_rgba(251,191,36,0.5)]" : "text-snow/20"
                                }`}
                        >
                            ★
                        </button>
                    ))}
                    {rating > 0 && <span className="ml-3 text-sm text-snow/60">{rating} / 5</span>}
                </div>
            </div>

            <div>
                <label className="label">Your review</label>
                <textarea
                    rows="4"
                    placeholder="What did you think of this book?"
                    value={comment}
                    onChange={(e) => setComment(e.target.value)}
                    className="input"
                />
            </div>

            <div className="flex gap-3">
                <button type="submit" disabled={saving} className="btn btn-primary">
                    {saving ? "Saving..." : "Submit Review"}
                </button>
                {onCancel && (
                    <button type="button" onClick={onCancel} className="btn btn-ghost">Cancel</button>
                )}
            </div>
        </form>
    );
}

export default ReviewForm;