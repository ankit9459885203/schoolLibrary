import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const Users = () => {
  const [users, setUsers] = useState([]);
  const [selectedUser, setSelectedUser] = useState(null);
  const [viewUser, setViewUser] = useState(null);
  const navigate = useNavigate();

  // fetch users
  const fetchUsers = async () => {
    try {
      const token = localStorage.getItem("token");

      const res = await axios.get("http://localhost:3000/admin/all", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setUsers(res.data.body);
    } catch (err) {
      console.error(err);
      alert("Failed to fetch users");
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  //  delete user
  const handleDelete = async (id) => {
    try {
      const token = localStorage.getItem("token");

      await axios.delete(`http://localhost:3000/admin/delete/${id}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      alert("User deleted");
      fetchUsers(); // refresh
    } catch (err) {
      alert("Delete failed");
    }
  };

  const handleUpdate = async () => {
    try {
      const token = localStorage.getItem("token");

      await axios.put(
        `http://localhost:3000/admin/update/${selectedUser.id}`,
        {
          name: selectedUser.name,
          email: selectedUser.email,
          role: selectedUser.role,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      alert("User updated");

      setSelectedUser(null); // close form
      fetchUsers(); // refresh list

    } catch (err) {
      console.error(err);
      alert("Update failed");
    }
  };



  const handleView = async (id) => {
    try {
      const token = localStorage.getItem("token");

      const res = await axios.get(
        `http://localhost:3000/admin/users/${id}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setViewUser(res.data.body);

    } catch (err) {
      console.error(err);
      alert("Failed to fetch user");
    }
  };



  const handleToggle = async (user) => {
  try {
    const token = localStorage.getItem("token");

    if (user.isBlocked) {
     
      await axios.put(
        `http://localhost:3000/admin/unblock/${user.id}`,
        {},
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
    } else {
     
      await axios.put(
        `http://localhost:3000/admin/block/${user.id}`,
        {},
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
    }

    fetchUsers(); // 🔥 refresh table

  } catch (err) {
    console.error(err);
    alert("Action failed");
  }
};


  return (
  <div className="container mt-4">

  <div className="d-flex justify-content-between align-items-center mb-4">
    <h2>Users List</h2>

   <button
  className="btn btn-primary"
  onClick={() => navigate("/createUser")}
>
  + Create User
</button>
  </div>

      <table className="table table-bordered table-hover">
        <thead className="table-dark">
          <tr>
            <th>ID</th>
            <th>Image</th>
            <th>Name</th>
            <th>Email</th>
            <th>Role</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {users.map((user) => (
            <tr key={user.id}>

              {/* ID */}
              <td>{user.id}</td>

              {/* Image */}
              <td>
                <img
                  src={`http://localhost:3000${user.image}`}
                  alt="user"
                  width="40"
                  height="40"
                  style={{ borderRadius: "50%" }}
                />
              </td>

              {/* Name */}
              <td>{user.name}</td>

              {/* Email */}
              <td>{user.email}</td>

              {/* Role */}
              <td>{user.role}</td>

              {/* Status */}
              <td>
                <div className="form-check form-switch">
                  <input
                    className="form-check-input"
                    type="checkbox"
                    checked={!user.isBlocked}   // ✅ ON = active
                    onChange={() => handleToggle(user)}
                  />
                </div>
              </td>

              {/* Actions */}
              <td>
                <button
                  className="btn btn-sm btn-info me-2"
                  onClick={() => handleView(user.id)}
                >
                  View
                </button>

                <button
                  className="btn btn-sm btn-warning me-2"
                  onClick={() => setSelectedUser(user)} >

                  Edit
                </button>

                <button
                  className="btn btn-sm btn-danger"
                  onClick={() => handleDelete(user.id)}
                >
                  Delete
                </button>
              </td>

            </tr>
          ))}
        </tbody>
      </table>
      {/* 🔥 EDIT FORM */}
      {selectedUser && (
        <div
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            backgroundColor: "rgba(0,0,0,0.5)",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            zIndex: 1000,
          }}
        >
          <div
            className="card p-4"
            style={{
              width: "350px",
              borderRadius: "10px",
            }}
          >
            <h4 className="mb-3 text-center">Edit User</h4>

            <input
              className="form-control mb-2"
              value={selectedUser.name}
              onChange={(e) =>
                setSelectedUser({ ...selectedUser, name: e.target.value })
              }
              placeholder="Name"
            />

            <input
              className="form-control mb-2"
              value={selectedUser.email}
              onChange={(e) =>
                setSelectedUser({ ...selectedUser, email: e.target.value })
              }
              placeholder="Email"
            />

            <input
              className="form-control mb-3"
              value={selectedUser.role}
              onChange={(e) =>
                setSelectedUser({ ...selectedUser, role: e.target.value })
              }
              placeholder="Role"
            />

            <div className="d-flex justify-content-between">
              <button className="btn btn-success" onClick={handleUpdate}>
                Update
              </button>

              <button
                className="btn btn-secondary"
                onClick={() => setSelectedUser(null)}
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}



      {viewUser && (
        <div
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            backgroundColor: "rgba(0,0,0,0.5)",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            zIndex: 1000,
          }}
        >
          <div
            className="card p-4 text-center"
            style={{ width: "350px", borderRadius: "10px" }}
          >
            <h4 className="mb-3">User Details</h4>

            {/* Image */}
            <img
              src={`http://localhost:3000${viewUser.image}`}
              alt="user"
              width="80"
              height="80"
              style={{ borderRadius: "50%", margin: "0 auto" }}
            />

            <p className="mt-3"><strong>ID:</strong> {viewUser.id}</p>
            <p><strong>Name:</strong> {viewUser.name}</p>
            <p><strong>Email:</strong> {viewUser.email}</p>
            <p><strong>Role:</strong> {viewUser.role}</p>

            <p>
              <strong>Status:</strong>{" "}
              {viewUser.isBlocked ? "Blocked" : "Active"}
            </p>

            <button
              className="btn btn-secondary mt-3"
              onClick={() => setViewUser(null)}
            >
              Close
            </button>
          </div>
        </div>
      )}



    </div>
  );
};

export default Users;