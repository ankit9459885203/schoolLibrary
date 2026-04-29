import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function Subadmin() {
  const [subadmins, setSubadmins] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const navigate = useNavigate();

  useEffect(() => {
    fetchSubadmins();
  }, []);

  const fetchSubadmins = async () => {
    try {
      const token = localStorage.getItem("token");

      const response = await axios.get(
        "http://localhost:3000/admin/subadmins",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setSubadmins(response.data.body);
      setLoading(false);
    } catch (err) {
      setError("Failed to fetch subadmins");
      setLoading(false);
    }
  };




  if (loading) return <h4>Loading...</h4>;
  if (error) return <h4 className="text-danger">{error}</h4>;

  return (
    <div className="container mt-4">
      <div className="d-flex justify-content-between align-items-center mb-4">
  <h2>SubAdmins List</h2>

  <button
    className="btn btn-primary"
    onClick={() => navigate("/createSubadmin")}
  >
    + Add SubAdmin
  </button>
</div>

      {subadmins.map((user) => (
        <div key={user.id} className="card mb-4 p-3 shadow-sm">

          {/* USER INFO */}
          <div className="mb-3">
            <h5>{user.name}</h5>
            <p className="mb-1">{user.email}</p>
          </div>

          <button
            className="btn btn-info btn-sm"
            onClick={() => navigate(`/permission/${user.id}`)}
          >
            Manage Permissions
          </button>

        </div>
      ))}
    </div>
  );
}

export default Subadmin;