import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { getBook, createBook, updateBook, getErrorMessage } from "../services/api";
import { CATEGORIES } from "../constants";
import LoadingSpinner from "../components/LoadingSpinner";
import ErrorMessage from "../components/ErrorMessage";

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

    if (loading) return <LoadingSpinner text="Loading book..." />;

    const inputClass = "w-full bg-ink border border-sand rounded px-3 py-2";

    return (
        <div className="max-w-xl mx-auto bg-panel border border-sand rounded p-6">
            <h1 className="text-2xl font-bold mb-4">{isEditing ? "Edit Book" : "Add New Book"}</h1>
            <ErrorMessage message={error} />

            <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                    <label className="block mb-1">Title</label>
                    <input name="title" value={form.title} onChange={handleChange} className={inputClass} />
                </div>
                <div>
                    <label className="block mb-1">Author</label>
                    <input name="author" value={form.author} onChange={handleChange} className={inputClass} />
                </div>
                <div>
                    <label className="block mb-1">Description</label>
                    <textarea name="description" rows="4" value={form.description} onChange={handleChange} className={inputClass} />
                </div>
                <div>
                    <label className="block mb-1">Cover Image URL</label>
                    <input name="coverImage" value={form.coverImage} onChange={handleChange} className={inputClass} />
                </div>
                <div>
                    <label className="block mb-1">Category</label>
                    <select name="category" value={form.category} onChange={handleChange} className={inputClass}>
                        <option value="">Select a category</option>
                        {CATEGORIES.map((cat) => (
                            <option key={cat} value={cat}>{cat}</option>
                        ))}
                    </select>
                </div>
                <div>
                    <label className="block mb-1">Published Year</label>
                    <input name="publishedYear" type="number" value={form.publishedYear} onChange={handleChange} className={inputClass} />
                </div>

                <div className="flex gap-3">
                    <button type="submit" disabled={saving} className="bg-night border border-sand rounded px-5 py-2 hover:bg-sand">
                        {saving ? "Saving..." : isEditing ? "Update Book" : "Add Book"}
                    </button>
                    <button type="button" onClick={() => navigate("/admin")} className="border border-sand rounded px-5 py-2 hover:bg-sand">
                        Cancel
                    </button>
                </div>
            </form>
        </div>
    );
}

export default BookForm;