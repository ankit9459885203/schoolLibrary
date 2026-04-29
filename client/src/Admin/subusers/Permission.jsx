import React, { useState, useEffect } from "react";
import axios from "axios";
import { useParams } from "react-router-dom";

function Permissions() {
  const { id } = useParams();

  const [permissions, setPermissions] = useState({});
  const [loading, setLoading] = useState(false);

  const modules = ["users", "books"];

  // 👉 Handle module permissions
  const handleChange = (module, field) => {
    setPermissions((prev) => ({
      ...prev,
      [module]: {
        ...prev[module],
        [field]: !prev[module]?.[field],
      },
    }));
  };

  // 👉 Dashboard toggle
  const handleDashboardToggle = () => {
    setPermissions((prev) => ({
      ...prev,
      dashboard: !prev.dashboard,
    }));
  };

  // 👉 CMS toggle
  const handleCmsToggle = () => {
    setPermissions((prev) => ({
      ...prev,
      cms: !prev.cms,
    }));
  };

  // 👉 SAVE API
  const handleSave = async () => {
    try {
      setLoading(true);

      const token = localStorage.getItem("token");

      const payload = modules.map((module) => ({
        module,
        ...(permissions[module] || {}), // 👈 fallback
        dashboard: Boolean(permissions.dashboard),
        cms: Boolean(permissions.cms),
      }));

      console.log("PAYLOAD:", payload); // 🔥 debug

      await axios.put(
        `http://localhost:3000/admin/subadmin/${id}/permissions`,
        payload,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      await fetchPermissions();
      window.location.reload();

      alert("Permissions updated successfully ✅");
    } catch (err) {
      console.error(err);
      alert("Failed to update permissions ❌");
    } finally {
      setLoading(false);
    }
  };

  // 👉 FETCH API
  const fetchPermissions = async () => {
    try {
      const token = localStorage.getItem("token");

      const res = await axios.get(
        `http://localhost:3000/admin/permissions/${id}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const apiData = res.data?.body?.permissions || [];

      const formatted = {};

      apiData.forEach((p, index) => {
        formatted[p.module] = {
          canCreate: p.canCreate,
          canReadAll: p.canReadAll,
          canReadById: p.canReadById,
          canUpdate: p.canUpdate,
          canDelete: p.canDelete,
          canBlock: p.canBlock,
          canUnblock: p.canUnblock,
        };


        formatted.dashboard = Boolean(p.dashboard);
        formatted.cms = Boolean(p.cms);
      });


      setPermissions(formatted);

      if (apiData.length > 0) {
        localStorage.setItem("permissions", JSON.stringify(formatted));
      }
    } catch (err) {
      console.error(err);
      alert("Failed to fetch permissions ❌");
    }
  };

  useEffect(() => {
    fetchPermissions();
  }, []);

  return (
    <div className="container mt-4">
      <h2 className="mb-4">Manage Permissions (User ID: {id})</h2>

      {/* 🔥 Dashboard + CMS */}
      <div className="d-flex gap-4 mb-3">
        <div className="form-check">
          <input
            type="checkbox"
            className="form-check-input"
            checked={permissions.dashboard || false}
            onChange={handleDashboardToggle}
          />
          <label className="form-check-label">Dashboard Access</label>
        </div>

        <div className="form-check">
          <input
            type="checkbox"
            className="form-check-input"
            checked={permissions.cms || false}
            onChange={handleCmsToggle}
          />
          <label className="form-check-label">CMS Access</label>
        </div>
      </div>

      {/* 🔥 TABLE */}
      <div className="table-responsive">
        <table className="table table-bordered">
          <thead className="table-dark">
            <tr>
              <th>Module</th>
              <th>Create</th>
              <th>Read All</th>
              <th>Read By Id</th>
              <th>Update</th>
              <th>Delete</th>
              <th>Block</th>
              <th>Unblock</th>
            </tr>
          </thead>

          <tbody>
            {modules.map((module) => (
              <tr key={module}>
                <td className="text-capitalize">{module}</td>

                {[
                  "canCreate",
                  "canReadAll",
                  "canReadById",
                  "canUpdate",
                  "canDelete",
                  "canBlock",
                  "canUnblock",
                ].map((perm) => (
                  <td key={perm} className="text-center">
                    <input
                      type="checkbox"
                      className="form-check-input"
                      checked={permissions[module]?.[perm] || false}
                      onChange={() => handleChange(module, perm)}
                    />
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* 🔥 BUTTON */}
      <div className="text-end">
        <button
          className="btn btn-success"
          onClick={handleSave}
          disabled={loading}
        >
          {loading ? "Saving..." : "Save Permissions"}
        </button>
      </div>
    </div>
  );
}

export default Permissions;