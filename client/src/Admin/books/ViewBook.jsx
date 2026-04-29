import React, { useEffect, useState } from "react";
import axios from "axios";
import { useParams, useNavigate } from "react-router-dom";

function ViewBook() {
  const { id } = useParams(); // get id from URL
  const navigate = useNavigate();

  const [book, setBook] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchBook = async () => {
      try {
        console.log("Fetching book ID:", id);

        const res = await axios.get(
          `http://localhost:3000/admin/books/${id}`
        );

        console.log("Response:", res.data);

        setBook(res.data.body); // correct
      } catch (err) {
        console.error(err);
        setError(err.response?.data?.message || "Failed to fetch book");
      } finally {
        setLoading(false);
      }
    };

    if (id) {
      fetchBook();
    }
  }, [id]);

  // 🔥 SAFE rendering (no crash)
  if (loading) {
    return <p className="text-center mt-4">Loading...</p>;
  }

  if (error) {
    return (
      <div className="alert alert-danger text-center mt-4">
        {error}
      </div>
    );
  }

  if (!book) {
    return <p className="text-center mt-4">No book found</p>;
  }

  return (
  <div className="container mt-5">

    {/* Back button */}
    <div className="mb-3">
      <button
        className="btn btn-secondary"
        onClick={() => navigate("/books")}
      >
        ← Back to List
      </button>
    </div>

    {/* Centered card */}
    <div className="row justify-content-center">
      <div className="col-md-6">  {/* 👈 controls width */}

        <div className="card shadow">
          <div className="card-body">

            <h4 className="text-center mb-4">Book Details</h4>

            <div className="mb-2">
              <strong>ID:</strong> {book.id}
            </div>

            <div className="mb-2">
              <strong>Title:</strong> {book.title}
            </div>

            <div className="mb-2">
              <strong>Author:</strong> {book.author}
            </div>

            <div className="mb-2">
              <strong>Published Year:</strong> {book.publishedYear}
            </div>

            <div className="mb-2">
              <strong>Available Copies:</strong> {book.availableCopies}
            </div>

          </div>
        </div>

      </div>
    </div>

  </div>
);
}

export default ViewBook;