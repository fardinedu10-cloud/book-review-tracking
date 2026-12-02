function ErrorMessage({ message }) {
    if (!message) return null;
    return (
        <div className="my-4 flex items-start gap-3 rounded-xl border border-red-400/30 bg-red-500/10 px-4 py-3 text-sm text-red-200">
            <span>⚠️</span>
            <span>{message}</span>
        </div>
    );
}

export default ErrorMessage;