import { Link } from "react-router-dom";
import RatingStars from "./RatingStars";

const placeholder = "https://placehold.co/300x420/071B2B/B9E4E8?text=No+Cover";

function BookCard({ book }) {
    return (
        // The whole card is a link to the details page
        <Link
            to={`/books/${book._id}`}
            className="group card card-hover overflow-hidden flex flex-col cursor-pointer min-w-0"
        >
            {/* Cover */}
            <div className="relative aspect-[3/4] overflow-hidden">
                <img
                    src={book.coverImage || placeholder}
                    alt={book.title}
                    onError={(e) => { e.target.src = placeholder; }}
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-abyss/80 via-transparent to-transparent opacity-80 transition-opacity duration-500 group-hover:opacity-100" />
                <span className="badge absolute top-3 left-3 backdrop-blur-md">{book.category}</span>
            </div>

            {/* Info */}
            <div className="p-5 flex flex-col flex-1 min-w-0">
                {/* truncate = one line + "..."; title shows the full name on hover */}
                <h3
                    title={book.title}
                    className="font-display text-lg font-bold leading-snug text-white truncate transition-colors duration-300 group-hover:text-mist"
                >
                    {book.title}
                </h3>
                <p title={book.author} className="text-sm text-mist/80 mt-1 truncate">
                    {book.author}
                </p>
                <div className="mt-3">
                    <RatingStars rating={book.averageRating} count={book.reviewCount} />
                </div>
            </div>
        </Link>
    );
}

export default BookCard;