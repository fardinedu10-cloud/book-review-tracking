import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";

function NotFound() {
    return (
        <div className="page-enter text-center py-24">
            <Helmet>
                <title>Page Not Found | BRT</title>
                <meta name="robots" content="noindex" />
            </Helmet>

            <p className="font-display text-8xl font-extrabold gradient-text">404</p>
            <h1 className="font-display text-3xl font-bold text-white mt-4">Page not found</h1>
            <p className="text-snow/60 mt-2">The page you are looking for does not exist.</p>
            <Link to="/" className="btn btn-primary mt-8">Back to Home</Link>
        </div>
    );
}

export default NotFound;