import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { getBook, createBook, updateBook, getErrorMessage } from "../services/api";
import { CATEGORIES } from "../constants";
import PageHeader from "../components/PageHeader";
import LoadingSpinner from "../components/LoadingSpinner";
import ErrorMessage from "../components/ErrorMessage";

const placeholder = "https://placehold.co/300x420/071B2B/B9E4E8?text=Cover+Preview";

function BookForm() {
    const { id } = useParams(); // if there is an id in the URL, we are editing
    const isEditing = !!id;
    const navigate = useNavigate();

    const [form, setForm] = useState({
        title: "",
        author: "",
        description: "",
        coverImage: "",
        category: "",
        publishedYear: "",
    });
    const [loading, setLoading] = useState(isEditing);
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState("");

    // When editing, load the book and fill the form
    useEffect(() => {
        if (!isEditing) return;
        const loadBook = async () => {
            try {
                const data = await getBook(id);
                const book = data.book;
                setForm({
                    title: book.title,
                    author: book.author,
                    description: book.description,
                    coverImage: book.coverImage || "",
                    category: book.category,
                    publishedYear: book.publishedYear || "",
                });
            } catch (err) {
                setError(getErrorMessage(err));
            } finally {
                setLoading(false);
            }
        };
        loadBook();
    }, [id]);

    // One handler for all inputs: uses the input's "name"
    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");

        if (!form.title || !form.author || !form.description || !form.category) {
            setError("Title, author, description and category are required");
            return;
        }

        try {
            setSaving(true);
            if (isEditing) {
                await updateBook(id, form); // UPDATE
            } else {
                await createBook(form); // CREATE
            }
            navigate("/admin");
        } catch (err) {
            setError(getErrorMessage(err));
        } finally {
            setSaving(false);
        }
    };

    const pageTitle = isEditing ? "Edit Book" : "Add New Book";

    if (loading) {
        return (
            <>
                <Helmet><title>{`${pageTitle} | BRT`}</title></Helmet>
                <LoadingSpinner text="Loading book..." />
            </>
        );
    }

    return (
        <div className="page-enter max-w-4xl mx-auto">
            <Helmet>
                <title>{`${pageTitle} | BRT`}</title>
                <meta name="description" content="Add or edit a book in the library." />
                <meta name="robots" content="noindex" />
            </Helmet>

            <PageHeader title={pageTitle} subtitle="Fill in the book details below." />

            <div className="card p-6 md:p-8 grid md:grid-cols-[1fr_220px] gap-8">
                <div>
                    <ErrorMessage message={error} />

                    <form onSubmit={handleSubmit} className="space-y-5">
                        <div>
                            <label className="label">Title</label>
                            <input name="title" value={form.title} onChange={handleChange} className="input" />
                        </div>
                        <div>
                            <label className="label">Author</label>
                            <input name="author" value={form.author} onChange={handleChange} className="input" />
                        </div>
                        <div>
                            <label className="label">Description</label>
                            <textarea name="description" rows="4" value={form.description} onChange={handleChange} className="input" />
                        </div>
                        <div>
                            <label className="label">Cover Image URL</label>
                            <input name="coverImage" value={form.coverImage} onChange={handleChange} className="input" />
                        </div>
                        <div className="grid sm:grid-cols-2 gap-5">
                            <div>
                                <label className="label">Category</label>
                                <select name="category" value={form.category} onChange={handleChange} className="input cursor-pointer">
                                    <option value="">Select a category</option>
                                    {CATEGORIES.map((cat) => (
                                        <option key={cat} value={cat}>{cat}</option>
                                    ))}
                                </select>
                            </div>
                            <div>
                                <label className="label">Published Year</label>
                                <input name="publishedYear" type="number" value={form.publishedYear} onChange={handleChange} className="input" />
                            </div>
                        </div>

                        <div className="flex gap-3 pt-2">
                            <button type="submit" disabled={saving} className="btn btn-primary">
                                {saving ? "Saving..." : isEditing ? "Update Book" : "Add Book"}
                            </button>
                            <button type="button" onClick={() => navigate("/admin")} className="btn btn-ghost">
                                Cancel
                            </button>
                        </div>
                    </form>
                </div>

                {/* Live cover preview */}
                <div className="hidden md:block">
                    <p className="label">Cover preview</p>
                    <img
                        src={form.coverImage || placeholder}
                        alt="Cover preview"
                        onError={(e) => { e.target.src = placeholder; }}
                        className="w-full rounded-xl border border-mist/15 shadow-xl shadow-black/40"
                    />
                </div>
            </div>
        </div>
    );
}

export default BookForm;