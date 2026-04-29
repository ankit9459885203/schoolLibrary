import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function AddBook() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    title: "",
    author: "",
    publishedYear: "",
    availableCopies: "",
  });

  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  // handle input change
  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  // handle submit
  const handleSubmit = async (e) => {
    e.preventDefault();

    setMessage("");
    setError("");

    try {
      const token = localStorage.getItem("token"); // required (POST is protected)

      const res = await axios.post(
        "http://localhost:3000/admin/books",
        form,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setMessage(res.data.message || "Book added successfully");

      // reset form
      setForm({
        title: "",
        author: "",
        publishedYear: "",
        availableCopies: "",
      });

      //  redirect back to book list
      setTimeout(() => {
        navigate("/books");
      }, 1000);

    } catch (err) {
      setError(err.response?.data?.message || "Failed to add book");
    }
  };

  return (
    <div className="container mt-4">
      <div className="row justify-content-center">
        <div className="col-md-5">

          <div className="card shadow">
            <div className="card-body">

              <h3 className="text-center mb-4">Add Book</h3>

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

                <button
                  type="submit"
                  className="btn btn-primary w-100"
                >
                  Add Book
                </button>
              </form>

            </div>
          </div>

        </div>
      </div>
    </div>
  );
}

export default AddBook;