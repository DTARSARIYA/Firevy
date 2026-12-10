
import React, { useState } from "react";
import {
  HelpCircle,
  Plus,
  Search,
  Pencil,
  Trash2,
  X,
  Eye,
} from "lucide-react";

export default function AdminFAQ() {
  const [faqs, setFaqs] = useState([]);
  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [selectedFAQ, setSelectedFAQ] = useState(null);

  const emptyForm = {
    question: "",
    answer: "",
    category: "General",
    status: "Active",
  };

  const [form, setForm] = useState(emptyForm);

  const closeForm = () => {
    setForm(emptyForm);
    setEditingId(null);
    setShowForm(false);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (editingId !== null) {
      setFaqs((previous) =>
        previous.map((faq) =>
          faq.id === editingId
            ? { ...faq, ...form }
            : faq
        )
      );
    } else {
      setFaqs((previous) => [
        {
          ...form,
          id: Date.now(),
          createdAt: new Date().toISOString(),
        },
        ...previous,
      ]);
    }

    closeForm();
  };

  const handleEdit = (faq) => {
    setForm({
      question: faq.question,
      answer: faq.answer,
      category: faq.category,
      status: faq.status,
    });

    setEditingId(faq.id);
    setShowForm(true);
  };

  const handleDelete = (id) => {
    if (!window.confirm("Are you sure you want to delete this FAQ?")) {
      return;
    }

    setFaqs((previous) =>
      previous.filter((faq) => faq.id !== id)
    );
  };

  const filteredFAQs = faqs.filter((faq) =>
    `${faq.question} ${faq.answer} ${faq.category}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  const activeCount = faqs.filter(
    (faq) => faq.status === "Active"
  ).length;

  const inactiveCount = faqs.length - activeCount;

  return (
    <div className="admin-dashboard">

      {/* PAGE HEADER */}
      <div className="admin-page-heading">
        <div>
          <h2>FAQ Management</h2>
          <p className="admin-muted">
            Manage frequently asked questions and answers.
          </p>
        </div>

        <button
          className="admin-add-project-btn"
          onClick={() => {
            setForm(emptyForm);
            setEditingId(null);
            setShowForm(true);
          }}
        >
          <Plus size={16} />
          Add New FAQ
        </button>
      </div>

      {/* STATISTICS */}
      <section className="admin-stats">

        <div className="admin-stat-card">
          <HelpCircle size={21} />
          <p>Total FAQs</p>
          <h2>{faqs.length}</h2>
        </div>

        <div className="admin-stat-card">
          <Eye size={21} />
          <p>Active FAQs</p>
          <h2>{activeCount}</h2>
        </div>

        <div className="admin-stat-card">
          <HelpCircle size={21} />
          <p>Inactive FAQs</p>
          <h2>{inactiveCount}</h2>
        </div>

      </section>

      {/* ADD / EDIT FORM */}
      {showForm && (
        <section className="admin-section">

          <div className="admin-section-heading">
            <div>
              <h2>
                {editingId !== null
                  ? "Edit FAQ"
                  : "Create New FAQ"}
              </h2>

              <p className="admin-muted">
                Enter your question and answer.
              </p>
            </div>

            <button onClick={closeForm} aria-label="Close form">
              <X size={20} />
            </button>
          </div>

          <form onSubmit={handleSubmit}>

            <div className="admin-form-group">
              <label>Question</label>

              <input
                type="text"
                required
                value={form.question}
                onChange={(e) =>
                  setForm({
                    ...form,
                    question: e.target.value,
                  })
                }
                placeholder="Enter frequently asked question"
              />
            </div>

            <div className="admin-form-group">
              <label>Category</label>

              <select
                value={form.category}
                onChange={(e) =>
                  setForm({
                    ...form,
                    category: e.target.value,
                  })
                }
              >
                <option value="General">General</option>
                <option value="Services">Services</option>
                <option value="Pricing">Pricing</option>
                <option value="Projects">Projects</option>
                <option value="Payments">Payments</option>
                <option value="Support">Support</option>
              </select>
            </div>

            <div className="admin-form-group">
              <label>Answer</label>

              <textarea
                required
                rows={6}
                value={form.answer}
                onChange={(e) =>
                  setForm({
                    ...form,
                    answer: e.target.value,
                  })
                }
                placeholder="Write the answer..."
              />
            </div>

            <div className="admin-form-group">
              <label>Status</label>

              <select
                value={form.status}
                onChange={(e) =>
                  setForm({
                    ...form,
                    status: e.target.value,
                  })
                }
              >
                <option value="Active">Active</option>
                <option value="Inactive">Inactive</option>
              </select>
            </div>

            <div style={{ display: "flex", gap: 12 }}>
              <button
                type="submit"
                className="admin-add-project-btn"
              >
                {editingId !== null ? "Update FAQ" : "Save FAQ"}
              </button>

              <button
                type="button"
                className="admin-add-project-btn"
                onClick={closeForm}
              >
                Cancel
              </button>
            </div>

          </form>
        </section>
      )}

      {/* FAQ LIST */}
      <section className="admin-section">

        <div className="admin-section-heading">
          <div>
            <h2>All Frequently Asked Questions</h2>
            <p className="admin-muted">
              View and manage your FAQ content.
            </p>
          </div>
        </div>

        {/* SEARCH */}
        <div className="admin-search-wrapper">
          <Search size={18} />

          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search questions or categories..."
          />
        </div>

        {/* TABLE */}
        <div className="admin-table-wrapper">

          <table className="admin-table">

            <thead>
              <tr>
                <th>QUESTION</th>
                <th>CATEGORY</th>
                <th>STATUS</th>
                <th>ACTIONS</th>
              </tr>
            </thead>

            <tbody>

              {filteredFAQs.length === 0 ? (
                <tr>
                  <td colSpan="4">
                    No FAQs found. Click Add New FAQ to create one.
                  </td>
                </tr>
              ) : (
                filteredFAQs.map((faq) => (
                  <tr key={faq.id}>

                    <td>
                      <strong>{faq.question}</strong>
                    </td>

                    <td>{faq.category}</td>

                    <td>
                      <span
                        className={`admin-status ${faq.status.toLowerCase()}`}
                      >
                        {faq.status}
                      </span>
                    </td>

                    <td>
                      <button
                        title="View FAQ"
                        onClick={() => setSelectedFAQ(faq)}
                      >
                        <Eye size={16} />
                      </button>

                      <button
                        title="Edit FAQ"
                        onClick={() => handleEdit(faq)}
                      >
                        <Pencil size={16} />
                      </button>

                      <button
                        title="Delete FAQ"
                        onClick={() => handleDelete(faq.id)}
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

      {/* FAQ DETAILS */}
      {selectedFAQ && (
        <section className="admin-section">

          <div className="admin-section-heading">
            <h2>FAQ Details</h2>

            <button
              onClick={() => setSelectedFAQ(null)}
              aria-label="Close details"
            >
              <X size={20} />
            </button>
          </div>

          <p><strong>Question:</strong> {selectedFAQ.question}</p>

          <p><strong>Category:</strong> {selectedFAQ.category}</p>

          <p><strong>Answer:</strong></p>

          <p>{selectedFAQ.answer}</p>

          <p><strong>Status:</strong> {selectedFAQ.status}</p>

        </section>
      )}

    </div>
  );
}
