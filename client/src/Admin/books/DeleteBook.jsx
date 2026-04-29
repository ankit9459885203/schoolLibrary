import React, { useEffect, useState } from "react";
import axios from "axios";
import { useParams, useNavigate } from "react-router-dom";

function DeleteBook() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [book, setBook] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  // 🔥 Fetch book (for confirmation display)
  useEffect(() => {
    const fetchBook = async () => {
      try {
        const res = await axios.get(
          `http://localhost:3000/admin/books/${id}`
        );
        setBook(res.data.body);
      } catch (err) {
        setError("Failed to fetch book");
      } finally {
        setLoading(false);
      }
    };

    if (id) {
      fetchBook();
    }
  }, [id]);

  // 🔥 Delete function
  const handleDelete = async () => {
    try {
      const token = localStorage.getItem("token");

      await axios.delete(
        `http://localhost:3000/admin/books/${id}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setMessage("Book deleted successfully");

      // redirect after delete
      setTimeout(() => {
        navigate("/books");
      }, 1000);

    } catch (err) {
      setError(err.response?.data?.message || "Failed to delete book");
    }
  };

  // 🔥 UI states
  if (loading) return <p className="text-center mt-4">Loading...</p>;

  if (error) {
    return (
      <div className="alert alert-danger text-center mt-4">
        {error}
      </div>
    );
  }

  return (
    <div className="container mt-5">

      <div className="row justify-content-center">
        <div className="col-md-6">

          <div className="card shadow">
            <div className="card-body text-center">

              <h4 className="mb-3 text-danger">Delete Book</h4>

              {message && (
                <div className="alert alert-success">{message}</div>
              )}

              <p>
                Are you sure you want to delete:
              </p>

              <p className="fw-bold">
                {book?.title} by {book?.author}
              </p>

              <div className="mt-4 d-flex justify-content-center gap-3">

                <button
                  className="btn btn-danger"
                  onClick={handleDelete}
                >
                  Yes, Delete
                </button>

                <button
                  className="btn btn-secondary"
                  onClick={() => navigate("/books")}
                >
                  Cancel
                </button>

              </div>

            </div>
          </div>

        </div>
      </div>

    </div>
  );
}

export default DeleteBook;