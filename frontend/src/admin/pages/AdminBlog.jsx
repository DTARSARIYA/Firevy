
import React, { useState } from "react";
import {
  Plus,
  Search,
  Pencil,
  Trash2,
  BookOpen,
  Eye,
  X,
} from "lucide-react";

export default function AdminBlog() {
  const [blogs, setBlogs] = useState([]);
  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);

  const emptyForm = {
    title: "",
    category: "",
    excerpt: "",
    content: "",
    image: "",
    status: "Draft",
  };

  const [form, setForm] = useState(emptyForm);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (editingId) {
      setBlogs((prev) =>
        prev.map((blog) =>
          blog.id === editingId
            ? { ...blog, ...form }
            : blog
        )
      );
    } else {
      setBlogs((prev) => [
        {
          ...form,
          id: Date.now(),
          createdAt: new Date().toISOString(),
        },
        ...prev,
      ]);
    }

    closeForm();
  };

  const closeForm = () => {
    setForm(emptyForm);
    setEditingId(null);
    setShowForm(false);
  };

  const editBlog = (blog) => {
    setForm({
      title: blog.title,
      category: blog.category,
      excerpt: blog.excerpt,
      content: blog.content,
      image: blog.image,
      status: blog.status,
    });

    setEditingId(blog.id);
    setShowForm(true);
  };

  const deleteBlog = (id) => {
    if (!window.confirm("Are you sure you want to delete this blog?")) {
      return;
    }

    setBlogs((prev) => prev.filter((blog) => blog.id !== id));
  };

  const filteredBlogs = blogs.filter((blog) =>
    `${blog.title} ${blog.category}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  const published = blogs.filter(
    (blog) => blog.status === "Published"
  ).length;

  return (
    <div className="admin-dashboard">

      <div className="admin-page-heading">
        <div>
          <h2>Blog Management</h2>
          <p className="admin-muted">
            Create, edit and manage your Firevy blog articles.
          </p>
        </div>

        <button
          className="admin-add-project-btn"
          onClick={() => setShowForm(true)}
        >
          <Plus size={16} />
          Add New Blog
        </button>
      </div>

      {/* Statistics */}
      <section className="admin-stats">
        <div className="admin-stat-card">
          <BookOpen size={20} />
          <p>Total Blogs</p>
          <h2>{blogs.length}</h2>
        </div>

        <div className="admin-stat-card">
          <Eye size={20} />
          <p>Published</p>
          <h2>{published}</h2>
        </div>

        <div className="admin-stat-card">
          <Pencil size={20} />
          <p>Drafts</p>
          <h2>{blogs.length - published}</h2>
        </div>
      </section>

      {/* Blog Form */}
      {showForm && (
        <section className="admin-section">
          <div className="admin-section-heading">
            <div>
              <h2>{editingId ? "Edit Blog" : "Create New Blog"}</h2>
              <p className="admin-muted">
                Enter your article information.
              </p>
            </div>

            <button onClick={closeForm} aria-label="Close form">
              <X size={20} />
            </button>
          </div>

          <form onSubmit={handleSubmit}>
            <div className="admin-form-group">
              <label>Blog Title</label>
              <input
                required
                value={form.title}
                onChange={(e) =>
                  setForm({ ...form, title: e.target.value })
                }
                placeholder="Enter blog title"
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
                placeholder="e.g. Web Design, Branding"
              />
            </div>

            <div className="admin-form-group">
              <label>Featured Image URL</label>
              <input
                value={form.image}
                onChange={(e) =>
                  setForm({ ...form, image: e.target.value })
                }
                placeholder="Enter image URL"
              />
            </div>

            <div className="admin-form-group">
              <label>Short Description</label>
              <textarea
                required
                rows={3}
                value={form.excerpt}
                onChange={(e) =>
                  setForm({ ...form, excerpt: e.target.value })
                }
                placeholder="Enter blog description"
              />
            </div>

            <div className="admin-form-group">
              <label>Blog Content</label>
              <textarea
                required
                rows={8}
                value={form.content}
                onChange={(e) =>
                  setForm({ ...form, content: e.target.value })
                }
                placeholder="Write your complete blog article..."
              />
            </div>

            <div className="admin-form-group">
              <label>Publication Status</label>
              <select
                value={form.status}
                onChange={(e) =>
                  setForm({ ...form, status: e.target.value })
                }
              >
                <option value="Draft">Draft</option>
                <option value="Published">Published</option>
              </select>
            </div>

            <div style={{ display: "flex", gap: "12px" }}>
              <button
                type="submit"
                className="admin-add-project-btn"
              >
                {editingId ? "Update Blog" : "Create Blog"}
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

      {/* Blog List */}
      <section className="admin-section">
        <div className="admin-section-heading">
          <div>
            <h2>All Blog Posts</h2>
            <p className="admin-muted">
              Manage your website articles.
            </p>
          </div>
        </div>

        <div className="admin-search-wrapper">
          <Search size={18} />

          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search blog posts..."
          />
        </div>

        <div className="admin-table-wrapper">
          <table className="admin-table">
            <thead>
              <tr>
                <th>TITLE</th>
                <th>CATEGORY</th>
                <th>STATUS</th>
                <th>DATE</th>
                <th>ACTIONS</th>
              </tr>
            </thead>

            <tbody>
              {filteredBlogs.length === 0 ? (
                <tr>
                  <td colSpan="5">
                    No blog posts found.
                  </td>
                </tr>
              ) : (
                filteredBlogs.map((blog) => (
                  <tr key={blog.id}>
                    <td>
                      <strong>{blog.title}</strong>
                    </td>

                    <td>{blog.category}</td>

                    <td>
                      <span
                        className={`admin-status ${
                          blog.status.toLowerCase()
                        }`}
                      >
                        {blog.status}
                      </span>
                    </td>

                    <td>
                      {new Date(blog.createdAt).toLocaleDateString("en-IN")}
                    </td>

                    <td>
                      <button
                        onClick={() => editBlog(blog)}
                        title="Edit"
                      >
                        <Pencil size={16} />
                      </button>

                      <button
                        onClick={() => deleteBlog(blog.id)}
                        title="Delete"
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
    </div>
  );
}
