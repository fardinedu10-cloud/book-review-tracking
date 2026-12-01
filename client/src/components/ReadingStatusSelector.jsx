import { STATUS_LABELS } from "../constants";

// currentStatus is null if the book is not in the user's list
function ReadingStatusSelector({ currentStatus, onChange, onRemove }) {
    return (
        <div className="bg-panel border border-sand rounded p-4">
            <h3 className="font-bold mb-3">My Reading Status</h3>
            <div className="flex flex-wrap gap-3">
                {Object.keys(STATUS_LABELS).map((status) => (
                    <button
                        key={status}
                        onClick={() => onChange(status)}
                        className={`border border-sand rounded px-4 py-2 ${currentStatus === status ? "bg-sand" : "bg-night hover:bg-sand"
                            }`}
                    >
                        {STATUS_LABELS[status]}
                    </button>
                ))}
            </div>
            {currentStatus && (
                <button onClick={onRemove} className="mt-3 text-sm text-gray-400 underline">
                    Remove from my list
                </button>
            )}
        </div>
    );
}

export default ReadingStatusSelector;