import React, { useEffect, useState } from "react";
import axios from "axios";
import { useParams, useNavigate } from "react-router-dom";

function UpdateBook() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    title: "",
    author: "",
    publishedYear: "",
    availableCopies: "",
  });

  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  // 🔥 Fetch book data
  useEffect(() => {
    const fetchBook = async () => {
      try {
        const res = await axios.get(
          `http://localhost:3000/admin/books/${id}`
        );

        const data = res.data.body;

        setForm({
          title: data.title || "",
          author: data.author || "",
          publishedYear: data.publishedYear || "",
          availableCopies: data.availableCopies || "",
        });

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

  // handle input
  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  // 🔥 Update book
  const handleSubmit = async (e) => {
    e.preventDefault();

    setMessage("");
    setError("");

    try {
      const token = localStorage.getItem("token");

      const res = await axios.put(
        `http://localhost:3000/admin/books/${id}`,
        form,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setMessage("Book updated successfully");

      // redirect after update
      setTimeout(() => {
        navigate("/books");
      }, 1000);

    } catch (err) {
      setError(err.response?.data?.message || "Failed to update book");
    }
  };

  // 🔥 UI states
  if (loading) return <p className="text-center mt-4">Loading...</p>;

  return (
    <div className="container mt-4">

      {/* Back */}
      <button
        className="btn btn-secondary mb-3"
        onClick={() => navigate("/books")}
      >
        ← Back to List
      </button>

      <div className="row justify-content-center">
        <div className="col-md-6">

          <div className="card shadow">
            <div className="card-body">

              <h4 className="text-center mb-4">Edit Book</h4>

              {message && (
                <div className="alert alert-success text-center">
                  {message}
                </div>
              )}

              {error && (
                <div className="alert alert-danger text-center">
                  {error}
                </div>
              )}

              <form onSubmit={handleSubmit}>

                <div className="mb-3">
                  <label className="form-label">Title</label>
                  <input
                    type="text"
                    name="title"
                    className="form-control"
                    value={form.title}
                    onChange={handleChange}
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label">Author</label>
                  <input
                    type="text"
                    name="author"
                    className="form-control"
                    value={form.author}
                    onChange={handleChange}
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label">Published Year</label>
                  <input
                    type="number"
                    name="publishedYear"
                    className="form-control"
                    value={form.publishedYear}
                    onChange={handleChange}
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label">Available Copies</label>
                  <input
                    type="number"
                    name="availableCopies"
                    className="form-control"
                    value={form.availableCopies}
                    onChange={handleChange}
                  />
                </div>

                <button className="btn btn-warning w-100">
                  Update Book
                </button>

              </form>

            </div>
          </div>

        </div>
      </div>

    </div>
  );
}

export default UpdateBook;