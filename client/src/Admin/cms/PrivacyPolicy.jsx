import React, { useEffect, useState } from "react";
import axios from "axios";

function PrivacyPolicy() {
  const [content, setContent] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  // ✅ Fetch existing policy
  const fetchPolicy = async () => {
    try {
      const token = localStorage.getItem("token");

      const res = await axios.get(
        "http://localhost:3000/admin/privacyPolicy",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      // 🔥 FIX HERE
      setContent(res.data.data?.content || "");

      setLoading(false);

    } catch (err) {
      console.error(err);
      alert("Failed to load privacy policy");
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPolicy();
  }, []);

  // ✅ Update policy
  const handleUpdate = async () => {
    try {
      if (!content.trim()) {
        return alert("Content is required");
      }

      setSaving(true);

      const token = localStorage.getItem("token");

      await axios.put(
        "http://localhost:3000/admin/privacyPolicy",
        { content },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      alert("Privacy policy updated successfully ✅");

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

        <h3 className="mb-3 text-center">Privacy Policy</h3>

        {/* TEXTAREA */}
        <textarea
          className="form-control mb-3"
          rows="10"
          value={content}
          onChange={(e) => setContent(e.target.value)}
          placeholder="Enter privacy policy content..."
        />

        {/* BUTTON */}
        <div className="text-end">
          <button
            className="btn btn-primary"
            onClick={handleUpdate}
            disabled={saving}
          >
            {saving ? "Updating..." : "Update Policy"}
          </button>
        </div>

      </div>
    </div>
  );
}

export default PrivacyPolicy;