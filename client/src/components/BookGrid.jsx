import BookCard from "./BookCard";

function BookGrid({ books }) {
    if (books.length === 0) {
        return <p className="text-center text-gray-400 py-10">No books found.</p>;
    }

    return (
        <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
            {books.map((book) => (
                <BookCard key={book._id} book={book} />
            ))}
        </div>
    );
}

export default BookGrid;