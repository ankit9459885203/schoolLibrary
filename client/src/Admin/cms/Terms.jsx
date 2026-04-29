import React, { useEffect, useState } from "react";
import axios from "axios";

function Terms() {
  const [content, setContent] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  // ✅ Fetch Terms
  const fetchTerms = async () => {
    try {
      const token = localStorage.getItem("token");

      const res = await axios.get(
        "http://localhost:3000/admin/terms",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      // 🔥 IMPORTANT (same fix as before)
      setContent(res.data.data?.content || "");

      setLoading(false);

    } catch (err) {
      console.error(err);
      alert("Failed to load Terms & Conditions");
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTerms();
  }, []);

  // ✅ Update Terms
  const handleUpdate = async () => {
    try {
      if (!content.trim()) {
        return alert("Content is required");
      }

      setSaving(true);

      const token = localStorage.getItem("token");

      await axios.put(
        "http://localhost:3000/admin/terms",
        { content },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      alert("Terms & Conditions updated successfully ✅");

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

        <h3 className="mb-3 text-center">Terms & Conditions</h3>

        {/* TEXTAREA */}
        <textarea
          className="form-control mb-3"
          rows="10"
          value={content}
          onChange={(e) => setContent(e.target.value)}
          placeholder="Enter Terms & Conditions..."
        />

        {/* BUTTON */}
        <div className="text-end">
          <button
            className="btn btn-primary"
            onClick={handleUpdate}
            disabled={saving}
          >
            {saving ? "Updating..." : "Update Terms"}
          </button>
        </div>

      </div>
    </div>
  );
}

export default Terms;