
import React, { useState } from "react";
import {
  FolderKanban,
  Plus,
  Search,
  Pencil,
  Trash2,
  X,
  Eye,
} from "lucide-react";

export default function AdminProjects() {
  const [projects, setProjects] = useState([]);
  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [selectedProject, setSelectedProject] = useState(null);

  const emptyForm = {
    title: "",
    category: "",
    client: "",
    description: "",
    image: "",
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
      setProjects((previous) =>
        previous.map((project) =>
          project.id === editingId
            ? { ...project, ...form }
            : project
        )
      );
    } else {
      setProjects((previous) => [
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

  const handleEdit = (project) => {
    setForm({
      title: project.title,
      category: project.category,
      client: project.client,
      description: project.description,
      image: project.image,
      status: project.status,
    });

    setEditingId(project.id);
    setShowForm(true);
  };

  const handleDelete = (id) => {
    if (!window.confirm("Are you sure you want to delete this project?")) {
      return;
    }

    setProjects((previous) =>
      previous.filter((project) => project.id !== id)
    );
  };

  const filteredProjects = projects.filter((project) =>
    `${project.title} ${project.category} ${project.client}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  const activeProjects = projects.filter(
    (project) => project.status === "Active"
  ).length;

  return (
    <div className="admin-dashboard">

      {/* HEADER */}
      <div className="admin-page-heading">
        <div>
          <h2>Projects Management</h2>
          <p className="admin-muted">
            Add, edit and manage your Firevy portfolio projects.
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
          Add New Project
        </button>
      </div>

      {/* STATISTICS */}
      <section className="admin-stats">

        <div className="admin-stat-card">
          <FolderKanban size={21} />
          <p>Total Projects</p>
          <h2>{projects.length}</h2>
        </div>

        <div className="admin-stat-card">
          <FolderKanban size={21} />
          <p>Active Projects</p>
          <h2>{activeProjects}</h2>
        </div>

        <div className="admin-stat-card">
          <FolderKanban size={21} />
          <p>Inactive Projects</p>
          <h2>{projects.length - activeProjects}</h2>
        </div>

      </section>

      {/* ADD / EDIT FORM */}
      {showForm && (
        <section className="admin-section">

          <div className="admin-section-heading">
            <div>
              <h2>
                {editingId !== null ? "Edit Project" : "Add New Project"}
              </h2>
              <p className="admin-muted">
                Enter project information below.
              </p>
            </div>

            <button onClick={closeForm} aria-label="Close form">
              <X size={20} />
            </button>
          </div>

          <form onSubmit={handleSubmit}>

            <div className="admin-form-group">
              <label>Project Title</label>
              <input
                required
                value={form.title}
                onChange={(e) =>
                  setForm({ ...form, title: e.target.value })
                }
                placeholder="Enter project title"
              />
            </div>

            <div className="admin-form-group">
              <label>Category</label>
              <input
                required
                value={form.category}
                onChange={(e) =>
                  setForm({ ...form, category: e.target.value })
                }
                placeholder="Web Design, Branding, Development"
              />
            </div>

            <div className="admin-form-group">
              <label>Client Name</label>
              <input
                value={form.client}
                onChange={(e) =>
                  setForm({ ...form, client: e.target.value })
                }
                placeholder="Enter client name"
              />
            </div>

            <div className="admin-form-group">
              <label>Project Image URL</label>
              <input
                value={form.image}
                onChange={(e) =>
                  setForm({ ...form, image: e.target.value })
                }
                placeholder="Enter image URL"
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
                placeholder="Describe your project..."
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
                {editingId !== null ? "Update Project" : "Save Project"}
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

      {/* PROJECT LIST */}
      <section className="admin-section">

        <div className="admin-section-heading">
          <div>
            <h2>All Projects</h2>
            <p className="admin-muted">
              View and manage portfolio projects.
            </p>
          </div>
        </div>

        <div className="admin-search-wrapper">
          <Search size={18} />

          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search projects..."
          />
        </div>

        <div className="admin-table-wrapper">

          <table className="admin-table">

            <thead>
              <tr>
                <th>PROJECT</th>
                <th>CATEGORY</th>
                <th>CLIENT</th>
                <th>STATUS</th>
                <th>ACTIONS</th>
              </tr>
            </thead>

            <tbody>

              {filteredProjects.length === 0 ? (
                <tr>
                  <td colSpan="5">
                    No projects found.
                  </td>
                </tr>
              ) : (
                filteredProjects.map((project) => (
                  <tr key={project.id}>

                    <td>
                      <strong>{project.title}</strong>
                    </td>

                    <td>{project.category}</td>

                    <td>{project.client || "—"}</td>

                    <td>
                      <span className={`admin-status ${project.status.toLowerCase()}`}>
                        {project.status}
                      </span>
                    </td>

                    <td>
                      <button
                        title="View"
                        onClick={() => setSelectedProject(project)}
                      >
                        <Eye size={16} />
                      </button>

                      <button
                        title="Edit"
                        onClick={() => handleEdit(project)}
                      >
                        <Pencil size={16} />
                      </button>

                      <button
                        title="Delete"
                        onClick={() => handleDelete(project.id)}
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

      {/* PROJECT DETAILS */}
      {selectedProject && (
        <section className="admin-section">
          <div className="admin-section-heading">
            <h2>Project Details</h2>

            <button onClick={() => setSelectedProject(null)}>
              <X size={20} />
            </button>
          </div>

          <h3>{selectedProject.title}</h3>
          <p><strong>Category:</strong> {selectedProject.category}</p>
          <p><strong>Client:</strong> {selectedProject.client}</p>
          <p><strong>Description:</strong> {selectedProject.description}</p>
          <p><strong>Status:</strong> {selectedProject.status}</p>

          {selectedProject.image && (
            <img
              src={selectedProject.image}
              alt={selectedProject.title}
              style={{ width: "100%", maxWidth: 400, borderRadius: 12 }}
            />
          )}
        </section>
      )}

    </div>
  );
}
