import { Link } from "react-router-dom";
import RatingStars from "./RatingStars";

// If the cover image fails to load, show a simple placeholder
const placeholder = "https://placehold.co/300x420/1B2C2F/ffffff?text=No+Cover";

function BookCard({ book }) {
    return (
        <div className="bg-panel border border-sand rounded overflow-hidden flex flex-col hover:border-gray-400">
            <img
                src={book.coverImage || placeholder}
                alt={book.title}
                onError={(e) => { e.target.src = placeholder; }}
                className="w-full h-64 object-cover"
            />
            <div className="p-4 flex flex-col flex-1">
                <h3 className="font-bold text-lg">{book.title}</h3>
                <p className="text-gray-300">{book.author}</p>
                <span className="inline-block self-start bg-sand text-sm px-2 py-0.5 rounded my-2">
                    {book.category}
                </span>
                <RatingStars rating={book.averageRating} count={book.reviewCount} />

                <Link
                    to={`/books/${book._id}`}
                    className="mt-4 text-center bg-night border border-sand rounded py-2 hover:bg-sand"
                >
                    View Details
                </Link>
            </div>
        </div>
    );
}

export default BookCard;