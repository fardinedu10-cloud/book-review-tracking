function ErrorMessage({ message }) {
    if (!message) return null;
    return (
        <div className="bg-red-950 border border-red-800 text-red-200 px-4 py-2 rounded my-3">
            {message}
        </div>
    );
}

export default ErrorMessage;