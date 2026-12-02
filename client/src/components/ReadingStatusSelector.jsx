import { STATUS_LABELS } from "../constants";

// currentStatus is null if the book is not in the user's list
function ReadingStatusSelector({ currentStatus, onChange, onRemove }) {
    return (
        <div className="card p-6">
            <h3 className="font-display text-xl font-bold text-white mb-4">My Reading Status</h3>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {Object.keys(STATUS_LABELS).map((status) => {
                    const isActive = currentStatus === status;
                    return (
                        <button
                            key={status}
                            onClick={() => onChange(status)}
                            className={`rounded-xl border px-4 py-3 font-semibold transition-all duration-300 hover:-translate-y-1 ${isActive
                                    ? "gradient-brand text-abyss border-transparent shadow-lg shadow-ocean/40"
                                    : "border-mist/20 bg-mist/5 text-snow/80 hover:border-ocean hover:bg-ocean/20 hover:text-white hover:shadow-lg hover:shadow-ocean/20"
                                }`}
                        >
                            {STATUS_LABELS[status]}
                        </button>
                    );
                })}
            </div>

            {currentStatus && (
                <button
                    onClick={onRemove}
                    className="mt-4 text-sm text-snow/50 underline underline-offset-4 hover:text-red-300 transition-colors"
                >
                    Remove from my list
                </button>
            )}
        </div>
    );
}

export default ReadingStatusSelector;