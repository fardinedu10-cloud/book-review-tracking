import { Link } from "react-router-dom";

function Footer() {
    return (
        <footer className="border-t border-mist/10 mt-10">
            <div className="max-w-6xl mx-auto px-4 py-8 flex flex-col sm:flex-row items-center justify-between gap-3 text-sm text-snow/50">
                <p>© {new Date().getFullYear()} Book Review & Read Tracker · University project</p>
                <div className="flex gap-6">
                    <Link to="/" className="hover:text-mist transition-colors">Home</Link>
                    <Link to="/books" className="hover:text-mist transition-colors">Books</Link>
                </div>
            </div>
        </footer>
    );
}

export default Footer;