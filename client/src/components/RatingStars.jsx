// Shows ★★★★☆ and "4.5 / 5". Display only.
function RatingStars({ rating = 0, count, size = "text-base" }) {
    if (rating === 0) {
        return <span className="text-sm text-snow/50">No ratings yet</span>;
    }

    const filled = Math.round(rating);

    return (
        <span className="inline-flex items-center gap-2 text-sm">
            <span className={`${size} tracking-wider`}>
                {[1, 2, 3, 4, 5].map((n) => (
                    <span key={n} className={n <= filled ? "text-amber-400" : "text-snow/20"}>★</span>
                ))}
            </span>
            <span className="font-semibold text-snow">
                {rating.toFixed(1)}
                <span className="font-normal text-snow/40"> / 5</span>
            </span>
            {count !== undefined && <span className="text-snow/50">({count})</span>}
        </span>
    );
}

export default RatingStars;