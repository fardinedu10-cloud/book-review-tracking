import { useState } from "react";
import { getErrorMessage } from "../services/api";
import ErrorMessage from "./ErrorMessage";

// Used for both writing a new review and editing an existing one
function ReviewForm({ existingReview, onSubmit, onCancel }) {
    const [rating, setRating] = useState(existingReview ? existingReview.rating : 0);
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

    return (
        <form onSubmit={handleSubmit} className="bg-panel border border-sand rounded p-4 space-y-3">
            <h3 className="font-bold text-lg">{existingReview ? "Edit Your Review" : "Write a Review"}</h3>
            <ErrorMessage message={error} />

            {/* Rating selector */}
            <div className="text-3xl">
                {[1, 2, 3, 4, 5].map((star) => (
                    <button
                        type="button"
                        key={star}
                        onClick={() => setRating(star)}
                        className={star <= rating ? "text-amber-400" : "text-gray-500"}
                    >
                        ★
                    </button>
                ))}
            </div>

            <textarea
                rows="3"
                placeholder="What did you think of this book?"
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                className="w-full bg-ink border border-sand rounded px-3 py-2"
            />

            <div className="flex gap-3">
                <button type="submit" disabled={saving} className="bg-night border border-sand rounded px-4 py-2 hover:bg-sand">
                    {saving ? "Saving..." : "Submit Review"}
                </button>
                {onCancel && (
                    <button type="button" onClick={onCancel} className="border border-sand rounded px-4 py-2 hover:bg-sand">
                        Cancel
                    </button>
                )}
            </div>
        </form>
    );
}

export default ReviewForm;