import { CATEGORIES } from "../constants";

function SearchBar({ search, setSearch, category, setCategory, onSubmit }) {
    const handleSubmit = (e) => {
        e.preventDefault();
        if (onSubmit) onSubmit();
    };

    return (
        <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3">
            <input
                type="text"
                placeholder="Search books..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="flex-1 bg-ink border border-sand rounded px-3 py-2"
            />
            <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="bg-ink border border-sand rounded px-3 py-2"
            >
                <option value="All">All Categories</option>
                {CATEGORIES.map((cat) => (
                    <option key={cat} value={cat}>{cat}</option>
                ))}
            </select>
            {onSubmit && (
                <button type="submit" className="bg-night border border-sand rounded px-5 py-2 hover:bg-sand">
                    Search
                </button>
            )}
        </form>
    );
}

export default SearchBar;