import BookCard from "./BookCard";

function BookGrid({ books }) {
    if (books.length === 0) {
        return (
            <div className="card py-16 text-center">
                <p className="text-5xl mb-3">📭</p>
                <p className="text-snow/60">No books found.</p>
            </div>
        );
    }

    return (
        <div className="grid gap-7 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
            {books.map((book) => (
                <BookCard key={book._id} book={book} />
            ))}
        </div>
    );
}

export default BookGrid;