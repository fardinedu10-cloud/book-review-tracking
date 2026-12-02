function LoadingSpinner({ text = "Loading..." }) {
    return (
        <div className="flex flex-col items-center justify-center gap-4 py-16">
            <div className="h-12 w-12 rounded-full border-4 border-mist/15 border-t-ocean animate-spin" />
            <p className="text-snow/60 text-sm">{text}</p>
        </div>
    );
}

export default LoadingSpinner;