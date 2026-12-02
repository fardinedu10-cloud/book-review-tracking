import RatingStars from "./RatingStars";

// Turns a date into "Today", "1 day ago", "5 days ago"
function timeAgo(dateString) {
    const days = Math.floor((Date.now() - new Date(dateString)) / (1000 * 60 * 60 * 24));
    if (days <= 0) return "Today";
    if (days === 1) return "1 day ago";
    return `${days} days ago`;
}

function ReviewCard({ review, isOwner, onEdit, onDelete }) {
    const name = review.user ? review.user.name : "Deleted user";

    return (
        <div
            className={`card card-hover p-5 ${isOwner ? "border-ocean/60" : ""}`}
        >
            <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                    <span className="w-10 h-10 rounded-full gradient-brand grid place-items-center font-bold text-abyss">
                        {name.charAt(0).toUpperCase()}
                    </span>
                    <div>
                        <p className="font-semibold text-white">
                            {name}
                            {isOwner && <span className="badge ml-2">You</span>}
                        </p>
                        <RatingStars rating={review.rating} />
                    </div>
                </div>
                <span className="text-xs text-snow/50 whitespace-nowrap">{timeAgo(review.createdAt)}</span>
            </div>

            <p className="mt-4 text-snow/85 leading-relaxed">"{review.comment}"</p>

            {isOwner && (
                <div className="mt-4 flex gap-3">
                    <button onClick={onEdit} className="btn btn-ghost btn-sm">Edit</button>
                    <button onClick={onDelete} className="btn btn-danger btn-sm">Delete</button>
                </div>
            )}
        </div>
    );
}

export default ReviewCard;