
import React, { useCallback, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import userService from "../../../services/userService";

const UserList = () => {
  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    const loadUsers = async () => {
      try {
        setError("");
        const response = await userService.getUsers();
        const remoteUsers = Array.isArray(response)
          ? response
          : response?.data?.data || response?.data || [];
        const savedUsers = JSON.parse(localStorage.getItem("users") || "[]");
        const combined = [...(Array.isArray(remoteUsers) ? remoteUsers : [])];
        savedUsers.forEach((saved) => {
          const savedId = saved._id || saved.id;
          if (!combined.some((item) => String(item._id || item.id) === String(savedId))) {
            combined.push(saved);
          }
        });
        if (active) setUsers(combined);
      } catch (err) {
        const savedUsers = JSON.parse(localStorage.getItem("users") || "[]");
        if (active) {
          setUsers(savedUsers);
          setError(err.message || "Users could not be loaded from the server.");
        }
      } finally {
        if (active) setLoading(false);
      }
    };
    loadUsers();
    return () => { active = false; };
  }, []);

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this user?"
    );

    if (confirmDelete) {
      try {
        if (String(id).length === 24) {
          await userService.deleteUser(id);
        }
      } catch (err) {
        setError(err.message || "User could not be deleted.");
        return;
      }
      const updatedUsers = users.filter(
        (user) => String(user._id || user.id) !== String(id)
      );

      setUsers(updatedUsers);

      localStorage.setItem("users", JSON.stringify(updatedUsers.filter((user) => !user._id)));
    }
  };

  const filteredUsers = users.filter((user) =>
    `${user.name} ${user.email} ${user.role}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  return (
    <div className="page-container">

      <div className="page-header">
        <div>
          <h2>User Management</h2>
          <p>Manage all system users</p>
        </div>

        <Link to="/admin/users/add" className="btn btn-primary">
          + Add User
        </Link>
      </div>

      {error && <p className="error-text">{error}</p>}

      <div className="table-controls">
        <input
          type="text"
          placeholder="Search user..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <div className="table-responsive">
        <table className="data-table">

          <thead>
            <tr>
              <th>Sr. No.</th>
              <th>Name</th>
              <th>Email</th>
              <th>Role</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {loading ? (
              <tr><td colSpan="5">Loading users...</td></tr>
            ) : filteredUsers.length > 0 ? (
              filteredUsers.map((user, index) => (
                <tr key={user._id || user.id || index}>
                  <td>{index + 1}</td>
                  <td>{user.name}</td>
                  <td>{user.email}</td>
                  <td>{user.role}</td>

                  <td>
                    <Link
                      to={`/admin/users/view/${user._id || user.id}`}
                      className="btn btn-info"
                    >
                      View
                    </Link>

                    {" "}

                    <Link
                      to={`/admin/users/edit/${user._id || user.id}`}
                      className="btn btn-warning"
                    >
                      Edit
                    </Link>

                    {" "}

                    <button
                      className="btn btn-danger"
                      onClick={() => handleDelete(user._id || user.id)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="5">
                  No users found
                </td>
              </tr>
            )}
          </tbody>

        </table>
      </div>

    </div>
  );
};

export default UserList;
