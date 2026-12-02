// import { Link } from "react-router-dom";
// import RatingStars from "./RatingStars";

// const placeholder = "https://placehold.co/300x420/071B2B/B9E4E8?text=No+Cover";

// function BookCard({ book }) {
//     return (
//         <div className="group card card-hover overflow-hidden flex flex-col">
//             {/* Cover */}
//             <div className="relative aspect-[3/4] overflow-hidden">
//                 <img
//                     src={book.coverImage || placeholder}
//                     alt={book.title}
//                     onError={(e) => { e.target.src = placeholder; }}
//                     className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
//                 />
//                 <div className="absolute inset-0 bg-gradient-to-t from-abyss/80 via-transparent to-transparent opacity-80 transition-opacity duration-500 group-hover:opacity-100" />
//                 <span className="badge absolute top-3 left-3 backdrop-blur-md">{book.category}</span>
//             </div>

//             {/* Info */}
//             <div className="p-5 flex flex-col flex-1">
//                 <h3 className="font-display text-lg font-bold leading-snug text-white line-clamp-2">{book.title}</h3>
//                 <p className="text-sm text-mist/80 mt-1">{book.author}</p>
//                 <div className="mt-3">
//                     <RatingStars rating={book.averageRating} count={book.reviewCount} />
//                 </div>

//                 <Link to={`/books/${book._id}`} className="btn btn-ghost mt-5 w-full">
//                     View Details
//                     <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
//                 </Link>
//             </div>
//         </div>
//     );
// }

// export default BookCard;
import { Link } from "react-router-dom";
import RatingStars from "./RatingStars";

const placeholder = "https://placehold.co/300x420/071B2B/B9E4E8?text=No+Cover";

function BookCard({ book }) {
    return (
        // The whole card is a link to the details page
        <Link
            to={`/books/${book._id}`}
            className="group card card-hover overflow-hidden flex flex-col cursor-pointer"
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
            <div className="p-5 flex flex-col flex-1">
                <h3 className="font-display text-lg font-bold leading-snug text-white line-clamp-2 transition-colors duration-300 group-hover:text-mist">
                    {book.title}
                </h3>
                <p className="text-sm text-mist/80 mt-1">{book.author}</p>
                <div className="mt-3">
                    <RatingStars rating={book.averageRating} count={book.reviewCount} />
                </div>
            </div>
        </Link>
    );
}

export default BookCard;