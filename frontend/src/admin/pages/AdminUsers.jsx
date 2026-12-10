import React, { useState } from "react";
import { Users, Search, Trash2, Eye, X } from "lucide-react";

export default function AdminUsers() {
  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState("");
  const [selectedUser, setSelectedUser] = useState(null);

  const filteredUsers = users.filter((user) =>
    `${user.name} ${user.email}`.toLowerCase().includes(search.toLowerCase())
  );

  const deleteUser = (id) => {
    if (window.confirm("Are you sure you want to delete this user?")) {
      setUsers((prev) => prev.filter((user) => user.id !== id));
    }
  };

  return (
    <div className="admin-dashboard">
      <div className="admin-page-heading">
        <div>
          <h1>Users Management</h1>
          <p className="admin-muted">View and manage website users.</p>
        </div>
      </div>

      <div className="admin-stats">
        <div className="admin-stat-card">
          <div>
            <p>Total Users</p>
            <h2>{users.length}</h2>
          </div>
          <Users size={25} />
        </div>
      </div>

      <div className="admin-section">
        <div className="admin-section-heading">
          <h2>All Users</h2>
          <div className="admin-search-wrapper">
            <Search size={17} />
            <input
              type="text"
              placeholder="Search users..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </div>

        <div className="admin-table-wrapper">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Joined</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredUsers.length > 0 ? (
                filteredUsers.map((user) => (
                  <tr key={user.id}>
                    <td>{user.name}</td>
                    <td>{user.email}</td>
                    <td>{user.joined}</td>
                    <td><span className="admin-status">Active</span></td>
                    <td>
                      <button type="button" onClick={() => setSelectedUser(user)} title="View">
                        <Eye size={17} />
                      </button>
                      <button type="button" onClick={() => deleteUser(user.id)} title="Delete">
                        <Trash2 size={17} />
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="5" style={{ textAlign: "center", padding: "30px" }}>
                    No users found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {selectedUser && (
        <div className="admin-modal-overlay">
          <div className="admin-modal">
            <div className="admin-section-heading">
              <h2>User Details</h2>
              <button type="button" onClick={() => setSelectedUser(null)}><X /></button>
            </div>
            <p><strong>Name:</strong> {selectedUser.name}</p>
            <p><strong>Email:</strong> {selectedUser.email}</p>
            <p><strong>Joined:</strong> {selectedUser.joined}</p>
          </div>
        </div>
      )}
    </div>
  );
}