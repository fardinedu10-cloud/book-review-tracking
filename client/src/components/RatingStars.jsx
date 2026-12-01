// Shows ★★★★☆ and "4.5 / 5". Used for display only.
function RatingStars({ rating = 0, count }) {
    if (rating === 0) {
        return <span className="text-gray-400 text-sm">No ratings yet</span>;
    }

    const filled = Math.round(rating);
    const stars = "★".repeat(filled) + "☆".repeat(5 - filled);

    return (
        <span className="text-sm">
            <span className="text-amber-400">{stars}</span>{" "}
            <span className="text-gray-300">
                {rating.toFixed(1)} / 5{count !== undefined && ` (${count})`}
            </span>
        </span>
    );
}

export default RatingStars;