import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function BookList() {
  const [books, setBooks] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  const navigate = useNavigate();

  useEffect(() => {
    const fetchBooks = async () => {
      try {
        const res = await axios.get(
          "http://localhost:3000/admin/books"
        );

        setBooks(res.data.body || []);
      } catch (err) {
        setError(err.response?.data?.message || "Failed to fetch books");
      } finally {
        setLoading(false);
      }
    };

    fetchBooks();
  }, []);

  return (
    <div className="container mt-4">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2>Book List</h2>
        <button
          className="btn btn-primary"
          onClick={() => navigate("/addBook")}
        >
          + Add Book
        </button>
      </div>

      {loading && <p className="text-center">Loading...</p>}

      {error && (
        <div className="alert alert-danger text-center">
          {error}
        </div>
      )}

      {!loading && !error && (
        <table className="table table-bordered table-striped">
          <thead className="table-dark">
            <tr>
              <th>#</th>
              <th>Title</th>
              <th>Author</th>
              <th>Year</th>
              <th>Copies</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {books.length > 0 ? (
              books.map((book, index) => (
                <tr key={book.id}>
                  <td>{index + 1}</td>
                  <td>{book.title}</td>
                  <td>{book.author}</td>
                  <td>{book.publishedYear}</td>
                  <td>{book.availableCopies}</td>

                  <td>
                    <button
                      className="btn btn-info btn-sm me-2"
                      onClick={() => navigate(`/viewBook/${book.id}`)}
                    >
                      View
                    </button>

                    <button
                      className="btn btn-warning btn-sm me-2"
                      onClick={() => navigate(`/updateBook/${book.id}`)}
                    >
                      Edit
                    </button>

                    <button
                      className="btn btn-danger btn-sm"
                      onClick={() => navigate(`/deleteBook/${book.id}`)}
                    >
                      Delete
                    </button>
                  </td>

                </tr>

              ))
            ) : (
              <tr>
                <td colSpan="5" className="text-center">
                  No books found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default BookList;