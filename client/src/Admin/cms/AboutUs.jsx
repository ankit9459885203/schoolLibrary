import React, { useEffect, useState } from "react";
import axios from "axios";

function AboutUs() {
  const [content, setContent] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  // ✅ Fetch About Us
  const fetchAboutUs = async () => {
    try {
      const token = localStorage.getItem("token");

      const res = await axios.get(
        "http://localhost:3000/admin/aboutUs",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      // 🔥 correct mapping
      setContent(res.data.data?.content || "");

      setLoading(false);

    } catch (err) {
      console.error(err);
      alert("Failed to load About Us");
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAboutUs();
  }, []);

  // ✅ Update About Us
  const handleUpdate = async () => {
    try {
      if (!content.trim()) {
        return alert("Content is required");
      }

      setSaving(true);

      const token = localStorage.getItem("token");

      await axios.put(
        "http://localhost:3000/admin/aboutUs",
        { content },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      alert("About Us updated successfully ✅");

    } catch (err) {
      console.error(err);
      alert(err?.response?.data?.message || "Update failed");
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <h4>Loading...</h4>;

  return (
    <div className="container mt-4">
      <div className="card p-4 shadow">

        <h3 className="mb-3 text-center">About Us</h3>

        {/* TEXTAREA */}
        <textarea
          className="form-control mb-3"
          rows="10"
          value={content}
          onChange={(e) => setContent(e.target.value)}
          placeholder="Enter About Us content..."
        />

        {/* BUTTON */}
        <div className="text-end">
          <button
            className="btn btn-primary"
            onClick={handleUpdate}
            disabled={saving}
          >
            {saving ? "Updating..." : "Update About Us"}
          </button>
        </div>

      </div>
    </div>
  );
}

export default AboutUs;