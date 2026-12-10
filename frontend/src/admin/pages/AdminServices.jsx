
import React, { useState } from "react";
import {
  BriefcaseBusiness,
  Plus,
  Search,
  Pencil,
  Trash2,
  X,
  Eye,
} from "lucide-react";

export default function AdminServices() {
  const emptyForm = {
    title: "",
    category: "Development",
    price: "",
    description: "",
    features: "",
    status: "Active",
  };

  const [services, setServices] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [selectedService, setSelectedService] = useState(null);

  const closeForm = () => {
    setForm(emptyForm);
    setEditingId(null);
    setShowForm(false);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const serviceData = {
      ...form,
      features: form.features
        .split("\n")
        .map((feature) => feature.trim())
        .filter(Boolean),
    };

    if (editingId !== null) {
      setServices((previous) =>
        previous.map((service) =>
          service.id === editingId
            ? { ...service, ...serviceData }
            : service
        )
      );
    } else {
      setServices((previous) => [
        {
          ...serviceData,
          id: Date.now(),
          createdAt: new Date().toISOString(),
        },
        ...previous,
      ]);
    }

    closeForm();
  };

  const handleEdit = (service) => {
    setForm({
      title: service.title,
      category: service.category,
      price: service.price,
      description: service.description,
      features: service.features.join("\n"),
      status: service.status,
    });

    setEditingId(service.id);
    setShowForm(true);
  };

  const handleDelete = (id) => {
    if (!window.confirm("Delete this service?")) return;

    setServices((previous) =>
      previous.filter((service) => service.id !== id)
    );
  };

  const filteredServices = services.filter((service) =>
    `${service.title} ${service.category}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  const activeCount = services.filter(
    (service) => service.status === "Active"
  ).length;

  return (
    <div className="admin-dashboard">

      <div className="admin-page-heading">
        <div>
          <h2>Services Management</h2>
          <p className="admin-muted">
            Create, edit and manage services offered by Firevy Studio.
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
          Add New Service
        </button>
      </div>

      {/* STATISTICS */}
      <section className="admin-stats">
        <div className="admin-stat-card">
          <BriefcaseBusiness size={21} />
          <p>Total Services</p>
          <h2>{services.length}</h2>
        </div>

        <div className="admin-stat-card">
          <BriefcaseBusiness size={21} />
          <p>Active Services</p>
          <h2>{activeCount}</h2>
        </div>

        <div className="admin-stat-card">
          <BriefcaseBusiness size={21} />
          <p>Inactive Services</p>
          <h2>{services.length - activeCount}</h2>
        </div>
      </section>

      {/* ADD / EDIT FORM */}
      {showForm && (
        <section className="admin-section">
          <div className="admin-section-heading">
            <div>
              <h2>
                {editingId !== null ? "Edit Service" : "Add New Service"}
              </h2>
              <p className="admin-muted">
                Enter your service details.
              </p>
            </div>

            <button onClick={closeForm}>
              <X size={20} />
            </button>
          </div>

          <form onSubmit={handleSubmit}>
            <div className="admin-form-group">
              <label>Service Name</label>
              <input
                required
                value={form.title}
                onChange={(e) =>
                  setForm({ ...form, title: e.target.value })
                }
                placeholder="Website Development"
              />
            </div>

            <div className="admin-form-group">
              <label>Category</label>
              <select
                value={form.category}
                onChange={(e) =>
                  setForm({ ...form, category: e.target.value })
                }
              >
                <option value="Development">Development</option>
                <option value="Design">Design</option>
                <option value="Branding">Branding</option>
                <option value="Marketing">Marketing</option>
                <option value="Other">Other</option>
              </select>
            </div>

            <div className="admin-form-group">
              <label>Starting Price</label>
              <input
                value={form.price}
                onChange={(e) =>
                  setForm({ ...form, price: e.target.value })
                }
                placeholder="Starting from ₹10,000"
              />
            </div>

            <div className="admin-form-group">
              <label>Description</label>
              <textarea
                required
                rows={5}
                value={form.description}
                onChange={(e) =>
                  setForm({ ...form, description: e.target.value })
                }
                placeholder="Describe your service..."
              />
            </div>

            <div className="admin-form-group">
              <label>Features (one per line)</label>
              <textarea
                rows={5}
                value={form.features}
                onChange={(e) =>
                  setForm({ ...form, features: e.target.value })
                }
                placeholder={"Responsive Design\nSEO Optimization\nMobile Friendly"}
              />
            </div>

            <div className="admin-form-group">
              <label>Status</label>
              <select
                value={form.status}
                onChange={(e) =>
                  setForm({ ...form, status: e.target.value })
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
                {editingId !== null ? "Update Service" : "Save Service"}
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

      {/* SERVICES TABLE */}
      <section className="admin-section">
        <div className="admin-section-heading">
          <div>
            <h2>All Services</h2>
            <p className="admin-muted">
              Manage your studio services.
            </p>
          </div>
        </div>

        <div className="admin-search-wrapper">
          <Search size={18} />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search services..."
          />
        </div>

        <div className="admin-table-wrapper">
          <table className="admin-table">
            <thead>
              <tr>
                <th>SERVICE</th>
                <th>CATEGORY</th>
                <th>PRICE</th>
                <th>STATUS</th>
                <th>ACTIONS</th>
              </tr>
            </thead>

            <tbody>
              {filteredServices.length === 0 ? (
                <tr>
                  <td colSpan="5">No services found.</td>
                </tr>
              ) : (
                filteredServices.map((service) => (
                  <tr key={service.id}>
                    <td><strong>{service.title}</strong></td>
                    <td>{service.category}</td>
                    <td>{service.price || "—"}</td>
                    <td>
                      <span className={`admin-status ${service.status.toLowerCase()}`}>
                        {service.status}
                      </span>
                    </td>
                    <td>
                      <button
                        title="View"
                        onClick={() => setSelectedService(service)}
                      >
                        <Eye size={16} />
                      </button>

                      <button
                        title="Edit"
                        onClick={() => handleEdit(service)}
                      >
                        <Pencil size={16} />
                      </button>

                      <button
                        title="Delete"
                        onClick={() => handleDelete(service.id)}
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

      {/* SERVICE DETAILS */}
      {selectedService && (
        <section className="admin-section">
          <div className="admin-section-heading">
            <h2>Service Details</h2>
            <button onClick={() => setSelectedService(null)}>
              <X size={20} />
            </button>
          </div>

          <h3>{selectedService.title}</h3>
          <p><strong>Category:</strong> {selectedService.category}</p>
          <p><strong>Price:</strong> {selectedService.price || "—"}</p>
          <p><strong>Description:</strong> {selectedService.description}</p>
          <p><strong>Status:</strong> {selectedService.status}</p>

          <h4>Features</h4>
          <ul>
            {selectedService.features.map((feature, index) => (
              <li key={index}>{feature}</li>
            ))}
          </ul>
        </section>
      )}

    </div>
  );
}
