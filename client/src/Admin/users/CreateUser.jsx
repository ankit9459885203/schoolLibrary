import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function CreateUser() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    role: "student",
    image: null,
  });

  const [loading, setLoading] = useState(false);

  // handle input change
  const handleChange = (e) => {
    const { name, value, files } = e.target;

    if (name === "image") {
      setFormData({ ...formData, image: files[0] });
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

  // submit form
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);

      const token = localStorage.getItem("token");

      const data = new FormData();
      data.append("name", formData.name);
      data.append("email", formData.email);
      data.append("password", formData.password);
      data.append("role", formData.role);

      if (formData.image) {
        data.append("image", formData.image);
      }

      await axios.post("http://localhost:3000/admin/create", data, {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "multipart/form-data",
        },
      });

      alert("User created successfully ");

      // redirect back to users list
      navigate("/users");

    } catch (err) {
      console.error(err);
      alert(err?.response?.data?.message || "Create user failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container mt-4">
      <div className="card p-4 shadow">
        <h3 className="mb-3 text-center">Create User</h3>

        <form onSubmit={handleSubmit}>

          {/* Name */}
          <input
            type="text"
            name="name"
            className="form-control mb-3"
            placeholder="Enter name"
            value={formData.name}
            onChange={handleChange}
          />

          {/* Email */}
          <input
            type="email"
            name="email"
            className="form-control mb-3"
            placeholder="Enter email"
            value={formData.email}
            onChange={handleChange}
          />

          {/* Password */}
          <input
            type="password"
            name="password"
            className="form-control mb-3"
            placeholder="Enter password"
            value={formData.password}
            onChange={handleChange}
          />

          {/* Role */}
          <select
            name="role"
            className="form-control mb-3"
            value={formData.role}
            onChange={handleChange}
          >
            <option value="student">Student</option>
            <option value="subadmin">Subadmin</option>
          </select>

          {/* Image */}
          <input
            type="file"
            name="image"
            className="form-control mb-3"
            onChange={handleChange}
          />

          {/* Buttons */}
          <div className="d-flex justify-content-between">
            <button
              type="submit"
              className="btn btn-success"
              disabled={loading}
            >
              {loading ? "Creating..." : "Create User"}
            </button>

            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => navigate("/users")}
            >
              Cancel
            </button>
          </div>

        </form>
      </div>
    </div>
  );
}

export default CreateUser;