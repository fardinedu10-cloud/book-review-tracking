import axios from "axios";

const api = axios.create({
    // baseURL: "http://localhost:5000/api",
    baseURL: "/api",
});

// Before every request, attach the token (if the user is logged in)
api.interceptors.request.use((config) => {
    const token = localStorage.getItem("token");
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
});

// Gets a readable message out of an axios error
export const getErrorMessage = (error) => {
    return error.response?.data?.message || "Something went wrong. Please try again.";
};

// ---------- AUTH ----------
export const registerUser = async (data) => (await api.post("/auth/register", data)).data;
export const loginUser = async (data) => (await api.post("/auth/login", data)).data;
export const getCurrentUser = async () => (await api.get("/auth/me")).data;

// ---------- BOOKS ----------
export const getBooks = async (params) => (await api.get("/books", { params })).data;
export const getBook = async (id) => (await api.get(`/books/${id}`)).data;
export const createBook = async (data) => (await api.post("/books", data)).data;
export const updateBook = async (id, data) => (await api.put(`/books/${id}`, data)).data;
export const deleteBook = async (id) => (await api.delete(`/books/${id}`)).data;

// ---------- REVIEWS ----------
export const getReviews = async (bookId) => (await api.get(`/books/${bookId}/reviews`)).data;
export const createReview = async (bookId, data) => (await api.post(`/books/${bookId}/reviews`, data)).data;
export const updateReview = async (id, data) => (await api.put(`/reviews/${id}`, data)).data;
export const deleteReview = async (id) => (await api.delete(`/reviews/${id}`)).data;

// ---------- READING LIST ----------
export const getReadingList = async () => (await api.get("/reading-list")).data;
export const setReadingStatus = async (bookId, status) =>
    (await api.post("/reading-list", { bookId, status })).data; // add or update by book
export const updateReadingStatus = async (id, status) =>
    (await api.put(`/reading-list/${id}`, { status })).data;
export const removeFromReadingList = async (id) => (await api.delete(`/reading-list/${id}`)).data;

// ---------- ADMIN ----------
export const getAdminStats = async () => (await api.get("/admin/stats")).data;