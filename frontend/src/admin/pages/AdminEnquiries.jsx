
import React, { useState } from "react";
import {
  MessageSquare,
  Search,
  Pencil,
  Trash2,
  X,
  Eye,
} from "lucide-react";

export default function AdminEnquiries() {
  const [enquiries, setEnquiries] = useState([]);
  const [search, setSearch] = useState("");
  const [selectedEnquiry, setSelectedEnquiry] = useState(null);
  const [editingId, setEditingId] = useState(null);

  const [form, setForm] = useState({
    name: "",
    email: "",
    type: "Contact",
    status: "New",
    message: "",
  });

  const [showForm, setShowForm] = useState(false);

  const resetForm = () => {
    setForm({
      name: "",
      email: "",
      type: "Contact",
      status: "New",
      message: "",
    });

    setEditingId(null);
    setShowForm(false);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (editingId !== null) {
      setEnquiries((previous) =>
        previous.map((item) =>
          item.id === editingId
            ? { ...item, ...form }
            : item
        )
      );
    } else {
      setEnquiries((previous) => [
        {
          ...form,
          id: Date.now(),
          createdAt: new Date().toISOString(),
        },
        ...previous,
      ]);
    }

    resetForm();
  };

  const handleEdit = (item) => {
    setForm({
      name: item.name,
      email: item.email,
      type: item.type,
      status: item.status,
      message: item.message,
    });

    setEditingId(item.id);
    setShowForm(true);
  };

  const handleDelete = (id) => {
    if (!window.confirm("Delete this enquiry?")) return;

    setEnquiries((previous) =>
      previous.filter((item) => item.id !== id)
    );
  };

  const filteredEnquiries = enquiries.filter((item) =>
    `${item.name} ${item.email} ${item.type}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  const newCount = enquiries.filter(
    (item) => item.status === "New"
  ).length;

  const completedCount = enquiries.filter(
    (item) => item.status === "Completed"
  ).length;

  return (
    <div className="admin-dashboard">

      {/* PAGE HEADER */}
      <div className="admin-page-heading">
        <div>
          <h2>Enquiries Management</h2>
          <p className="admin-muted">
            Manage contact and project enquiries received by Firevy.
          </p>
        </div>

        <button
          className="admin-add-project-btn"
          onClick={() => setShowForm(true)}
        >
          Add Enquiry
        </button>
      </div>

      {/* STATISTICS */}
      <section className="admin-stats">
        <div className="admin-stat-card">
          <MessageSquare size={20} />
          <p>Total Enquiries</p>
          <h2>{enquiries.length}</h2>
        </div>

        <div className="admin-stat-card">
          <Eye size={20} />
          <p>New Enquiries</p>
          <h2>{newCount}</h2>
        </div>

        <div className="admin-stat-card">
          <MessageSquare size={20} />
          <p>Completed</p>
          <h2>{completedCount}</h2>
        </div>
      </section>

      {/* ADD / EDIT FORM */}
      {showForm && (
        <section className="admin-section">
          <div className="admin-section-heading">
            <h2>
              {editingId !== null
                ? "Edit Enquiry"
                : "Add New Enquiry"}
            </h2>

            <button onClick={resetForm}>
              <X size={20} />
            </button>
          </div>

          <form onSubmit={handleSubmit}>
            <div className="admin-form-group">
              <label>Customer Name</label>
              <input
                required
                value={form.name}
                onChange={(e) =>
                  setForm({ ...form, name: e.target.value })
                }
                placeholder="Enter customer name"
              />
            </div>

            <div className="admin-form-group">
              <label>Email Address</label>
              <input
                required
                type="email"
                value={form.email}
                onChange={(e) =>
                  setForm({ ...form, email: e.target.value })
                }
                placeholder="customer@example.com"
              />
            </div>

            <div className="admin-form-group">
              <label>Enquiry Type</label>
              <select
                value={form.type}
                onChange={(e) =>
                  setForm({ ...form, type: e.target.value })
                }
              >
                <option value="Contact">Contact</option>
                <option value="Project">Project</option>
              </select>
            </div>

            <div className="admin-form-group">
              <label>Status</label>
              <select
                value={form.status}
                onChange={(e) =>
                  setForm({ ...form, status: e.target.value })
                }
              >
                <option value="New">New</option>
                <option value="In Progress">In Progress</option>
                <option value="Completed">Completed</option>
              </select>
            </div>

            <div className="admin-form-group">
              <label>Message</label>
              <textarea
                rows={5}
                value={form.message}
                onChange={(e) =>
                  setForm({ ...form, message: e.target.value })
                }
                placeholder="Enter enquiry message"
              />
            </div>

            <button
              type="submit"
              className="admin-add-project-btn"
            >
              {editingId !== null ? "Update Enquiry" : "Save Enquiry"}
            </button>

            <button
              type="button"
              className="admin-add-project-btn"
              onClick={resetForm}
            >
              Cancel
            </button>
          </form>
        </section>
      )}

      {/* SEARCH */}
      <section className="admin-section">
        <div className="admin-section-heading">
          <div>
            <h2>All Enquiries</h2>
            <p className="admin-muted">
              View and manage customer messages.
            </p>
          </div>
        </div>

        <div className="admin-search-wrapper">
          <Search size={18} />

          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by name, email or type..."
          />
        </div>

        {/* TABLE */}
        <div className="admin-table-wrapper">
          <table className="admin-table">
            <thead>
              <tr>
                <th>NAME</th>
                <th>EMAIL</th>
                <th>TYPE</th>
                <th>STATUS</th>
                <th>DATE</th>
                <th>ACTIONS</th>
              </tr>
            </thead>

            <tbody>
              {filteredEnquiries.length === 0 ? (
                <tr>
                  <td colSpan="6">
                    No enquiries found.
                  </td>
                </tr>
              ) : (
                filteredEnquiries.map((item) => (
                  <tr key={item.id}>
                    <td>{item.name}</td>
                    <td>{item.email}</td>
                    <td>{item.type}</td>
                    <td>
                      <span className="admin-status">
                        {item.status}
                      </span>
                    </td>
                    <td>
                      {new Date(item.createdAt).toLocaleDateString("en-IN")}
                    </td>
                    <td>
                      <button
                        title="View"
                        onClick={() => setSelectedEnquiry(item)}
                      >
                        <Eye size={16} />
                      </button>

                      <button
                        title="Edit"
                        onClick={() => handleEdit(item)}
                      >
                        <Pencil size={16} />
                      </button>

                      <button
                        title="Delete"
                        onClick={() => handleDelete(item.id)}
                      >
                        <Trash2 size={16} />
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </section>

      {/* VIEW ENQUIRY */}
      {selectedEnquiry && (
        <section className="admin-section">
          <div className="admin-section-heading">
            <h2>Enquiry Details</h2>
            <button onClick={() => setSelectedEnquiry(null)}>
              <X size={20} />
            </button>
          </div>

          <p><strong>Name:</strong> {selectedEnquiry.name}</p>
          <p><strong>Email:</strong> {selectedEnquiry.email}</p>
          <p><strong>Type:</strong> {selectedEnquiry.type}</p>
          <p><strong>Status:</strong> {selectedEnquiry.status}</p>
          <p><strong>Message:</strong> {selectedEnquiry.message}</p>
        </section>
      )}

    </div>
  );
}
