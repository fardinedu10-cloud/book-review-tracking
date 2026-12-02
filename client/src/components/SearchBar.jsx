import { CATEGORIES } from "../constants";

function SearchBar({ search, setSearch, category, setCategory, onSubmit }) {
    const handleSubmit = (e) => {
        e.preventDefault();
        if (onSubmit) onSubmit();
    };

    return (
        <form onSubmit={handleSubmit} className="card p-3 flex flex-col sm:flex-row gap-3">
            <div className="relative flex-1">
                <svg
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-mist/60"
                    width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                    strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
                >
                    <circle cx="11" cy="11" r="8" />
                    <path d="m21 21-4.3-4.3" />
                </svg>
                <input
                    type="text"
                    placeholder="Search books..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    className="input"
                    style={{ paddingLeft: "2.75rem" }}
                />
            </div>

            <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="input sm:w-52 cursor-pointer"
            >
                <option value="All">All Categories</option>
                {CATEGORIES.map((cat) => (
                    <option key={cat} value={cat}>{cat}</option>
                ))}
            </select>

            {onSubmit && (
                <button type="submit" className="btn btn-primary">Search</button>
            )}
        </form>
    );
}

export default SearchBar;