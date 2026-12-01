import RatingStars from "./RatingStars";

// Turns a date into "Today", "1 day ago", "5 days ago"
function timeAgo(dateString) {
    const days = Math.floor((Date.now() - new Date(dateString)) / (1000 * 60 * 60 * 24));
    if (days <= 0) return "Today";
    if (days === 1) return "1 day ago";
    return `${days} days ago`;
}

function ReviewCard({ review, isOwner, onEdit, onDelete }) {
    return (
        <div className="bg-panel border border-sand rounded p-4">
            <div className="flex justify-between items-start gap-3">
                <div>
                    <p className="font-bold">{review.user ? review.user.name : "Deleted user"}</p>
                    <RatingStars rating={review.rating} />
                </div>
                <span className="text-sm text-gray-400">{timeAgo(review.createdAt)}</span>
            </div>

            <p className="mt-2 text-gray-200">"{review.comment}"</p>

            {isOwner && (
                <div className="mt-3 flex gap-3">
                    <button onClick={onEdit} className="bg-night border border-sand rounded px-3 py-1 hover:bg-sand">
                        Edit
                    </button>
                    <button onClick={onDelete} className="bg-night border border-sand rounded px-3 py-1 hover:bg-sand">
                        Delete
                    </button>
                </div>
            )}
        </div>
    );
}

export default ReviewCard;