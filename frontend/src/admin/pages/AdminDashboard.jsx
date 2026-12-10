
import React, { useEffect, useMemo, useState } from "react";
import {
  FolderKanban,
  BriefcaseBusiness,
  MessageSquare,
  Bell,
  ArrowUpRight,
  Plus,
  RefreshCw,
  ChartNoAxesCombined,
} from "lucide-react";

const API_URL = (
  import.meta.env.VITE_API_URL || "http://localhost:5000"
).replace(/\/$/, "") + "/api";

const formatDate = (date) => {
  if (!date) return "—";

  return new Date(date).toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
};

const DonutChart = ({ firstValue, secondValue, total, firstColor, secondColor }) => {
  const firstPercent = total > 0 ? (firstValue / total) * 100 : 0;

  return (
    <div
      className="admin-donut-chart"
      style={{
        background:
          total > 0
            ? `conic-gradient(${firstColor} 0% ${firstPercent}%, ${secondColor} ${firstPercent}% 100%)`
            : "#eae9e5",
      }}
    >
      <div className="admin-donut-center">
        <strong>{total}</strong>
        <span>Total</span>
      </div>
    </div>
  );
};

export default function AdminDashboard() {
  const [stats, setStats] = useState(null);
  const [recentEnquiries, setRecentEnquiries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchDashboard = async () => {
    try {
      setLoading(true);
      setError("");

      const token = localStorage.getItem("firevy_admin_token");

      if (!token) {
        throw new Error("Please log in again to access the dashboard.");
      }

      const response = await fetch(`${API_URL}/dashboard/stats`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.message || "Unable to load dashboard.");
      }

      setStats(data.stats);
      setRecentEnquiries(data.recentEnquiries || []);
    } catch (err) {
      setError(err.message || "Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboard();
  }, []);

  const analytics = useMemo(() => {
    const totalProjects = Number(stats?.totalProjects) || 0;
    const activeProjects = Number(stats?.activeProjects) || 0;
    const inactiveProjects = Math.max(0, totalProjects - activeProjects);

    const totalEnquiries = Number(stats?.totalEnquiries) || 0;
    const newEnquiries = Number(stats?.newEnquiries) || 0;
    const otherEnquiries = Math.max(0, totalEnquiries - newEnquiries);

    return {
      totalProjects,
      activeProjects,
      inactiveProjects,
      totalEnquiries,
      newEnquiries,
      otherEnquiries,
      activePercent: totalProjects
        ? (activeProjects / totalProjects) * 100
        : 0,
      inactivePercent: totalProjects
        ? (inactiveProjects / totalProjects) * 100
        : 0,
      newPercent: totalEnquiries
        ? (newEnquiries / totalEnquiries) * 100
        : 0,
      otherPercent: totalEnquiries
        ? (otherEnquiries / totalEnquiries) * 100
        : 0,
    };
  }, [stats]);

  const statCards = stats
    ? [
        {
          title: "Total Projects",
          value: stats.totalProjects,
          description: `${stats.activeProjects} active projects`,
          icon: FolderKanban,
        },
        {
          title: "Active Projects",
          value: stats.activeProjects,
          description: `${stats.featuredProjects} featured projects`,
          icon: BriefcaseBusiness,
        },
        {
          title: "Total Enquiries",
          value: stats.totalEnquiries,
          description: `${stats.totalContactEnquiries} contact enquiries`,
          icon: MessageSquare,
        },
        {
          title: "New Enquiries",
          value: stats.newEnquiries,
          description: `${stats.newContactEnquiries} contact · ${stats.newProjectEnquiries} project`,
          icon: Bell,
        },
      ]
    : [];

  return (
    <div className="admin-dashboard">

      {/* PAGE HEADER */}
      <div className="admin-page-heading">
        <div>
          <h2>Dashboard Overview</h2>
          <p className="admin-muted">
            Here's what's happening with your studio today.
          </p>
        </div>

        <button
          className="admin-add-project-btn"
          onClick={fetchDashboard}
          disabled={loading}
        >
          <RefreshCw size={15} />
          {loading ? "Loading..." : "Refresh"}
        </button>
      </div>

      {/* ERROR MESSAGE */}
      {error && (
        <div className="admin-error-message" role="alert">
          {error}
        </div>
      )}

      {/* STATISTICS */}
      <section className="admin-stats">
        {loading && !stats ? (
          <p className="admin-muted">Loading dashboard statistics...</p>
        ) : (
          statCards.map((stat) => {
            const Icon = stat.icon;

            return (
              <div className="admin-stat-card" key={stat.title}>
                <div className="admin-stat-top">
                  <div className="admin-stat-icon">
                    <Icon size={19} />
                  </div>

                  <ArrowUpRight size={16} color="#ff6b35" />
                </div>

                <p>{stat.title}</p>
                <h2>{stat.value ?? 0}</h2>

                <small className="admin-muted">
                  {stat.description}
                </small>
              </div>
            );
          })
        )}
      </section>

      {/* STUDIO OVERVIEW */}
      <section className="admin-section">
        <div className="admin-section-heading">
          <div>
            <h2>Studio Overview</h2>
            <p className="admin-muted">
              Current project and enquiry summary
            </p>
          </div>
        </div>

        {stats && (
          <div className="admin-overview-progress">

            <div className="admin-progress-item">
              <div className="admin-progress-label">
                <strong>Active Projects</strong>
                <span>
                  {analytics.activeProjects} / {analytics.totalProjects}
                </span>
              </div>

              <div className="admin-progress-track">
                <div
                  className="admin-progress-fill"
                  style={{ width: `${analytics.activePercent}%` }}
                />
              </div>
            </div>

            <div className="admin-progress-item">
              <div className="admin-progress-label">
                <strong>New Enquiries</strong>
                <span>
                  {analytics.newEnquiries} / {analytics.totalEnquiries}
                </span>
              </div>

              <div className="admin-progress-track">
                <div
                  className="admin-progress-fill"
                  style={{ width: `${analytics.newPercent}%` }}
                />
              </div>
            </div>

          </div>
        )}
      </section>

      {/* ANALYTICS CHARTS */}
      <section className="admin-section">
        <div className="admin-section-heading">
          <div>
            <h2>
              <ChartNoAxesCombined
                size={18}
                style={{ verticalAlign: "middle", marginRight: 8 }}
              />
              Analytics & Performance
            </h2>
            <p className="admin-muted">
              Visual breakdown of your studio performance.
            </p>
          </div>
        </div>

        {loading && !stats ? (
          <p className="admin-muted">Loading analytics...</p>
        ) : (
          <div className="admin-analytics-grid">

            {/* PROJECT ANALYSIS */}
            <div className="admin-analytics-card">
              <div className="admin-analytics-heading">
                <div>
                  <h3>Project Analysis</h3>
                  <p>Project status breakdown</p>
                </div>
                <FolderKanban size={21} />
              </div>

              <div className="admin-donut-layout">
                <DonutChart
                  firstValue={analytics.activeProjects}
                  secondValue={analytics.inactiveProjects}
                  total={analytics.totalProjects}
                  firstColor="#ff6b35"
                  secondColor="#dedbd5"
                />

                <div className="admin-chart-legend">
                  <div className="admin-legend-item">
                    <span className="admin-legend-dot active-dot" />
                    <span>Active Projects</span>
                    <strong>{analytics.activeProjects}</strong>
                  </div>

                  <div className="admin-legend-item">
                    <span className="admin-legend-dot inactive-dot" />
                    <span>Inactive Projects</span>
                    <strong>{analytics.inactiveProjects}</strong>
                  </div>
                </div>
              </div>

              <div className="admin-chart-insight">
                {analytics.totalProjects
                  ? `${Math.round(analytics.activePercent)}% of your projects are currently active.`
                  : "Add projects to see your project analysis."}
              </div>
            </div>

            {/* ENQUIRY ANALYSIS */}
            <div className="admin-analytics-card">
              <div className="admin-analytics-heading">
                <div>
                  <h3>Enquiry Analysis</h3>
                  <p>Enquiry status breakdown</p>
                </div>
                <MessageSquare size={21} />
              </div>

              <div className="admin-donut-layout">
                <DonutChart
                  firstValue={analytics.newEnquiries}
                  secondValue={analytics.otherEnquiries}
                  total={analytics.totalEnquiries}
                  firstColor="#ff6b35"
                  secondColor="#dedbd5"
                />

                <div className="admin-chart-legend">
                  <div className="admin-legend-item">
                    <span className="admin-legend-dot active-dot" />
                    <span>New Enquiries</span>
                    <strong>{analytics.newEnquiries}</strong>
                  </div>

                  <div className="admin-legend-item">
                    <span className="admin-legend-dot inactive-dot" />
                    <span>Other Enquiries</span>
                    <strong>{analytics.otherEnquiries}</strong>
                  </div>
                </div>
              </div>

              <div className="admin-chart-insight">
                {analytics.totalEnquiries
                  ? `${Math.round(analytics.newPercent)}% of received enquiries are new.`
                  : "Your enquiry analysis will appear when customers contact you."}
              </div>
            </div>

          </div>
        )}
      </section>

      {/* RECENT ENQUIRIES */}
      <section className="admin-section">
        <div className="admin-section-heading">
          <div>
            <h2>Recent Enquiries</h2>
            <p className="admin-muted">
              Latest messages received from your website
            </p>
          </div>

          <button
            className="admin-add-project-btn"
            onClick={() => {
              window.location.href = "/admin/enquiries";
            }}
          >
            <Plus size={15} />
            Manage Enquiries
          </button>
        </div>

        <div className="admin-table-wrapper">
          <table className="admin-table">
            <thead>
              <tr>
                <th>NAME</th>
                <th>EMAIL</th>
                <th>TYPE</th>
                <th>STATUS</th>
                <th>DATE</th>
              </tr>
            </thead>

            <tbody>
              {loading && (
                <tr>
                  <td colSpan="5">Loading enquiries...</td>
                </tr>
              )}

              {!loading && recentEnquiries.length === 0 && (
                <tr>
                  <td colSpan="5">No enquiries received yet.</td>
                </tr>
              )}

              {!loading &&
                recentEnquiries.map((enquiry) => (
                  <tr key={`${enquiry.enquiryType}-${enquiry._id}`}>
                    <td>{enquiry.name}</td>
                    <td>{enquiry.email}</td>

                    <td>
                      {enquiry.enquiryType === "contact"
                        ? "Contact"
                        : "Project"}
                    </td>

                    <td>
                      <span
                        className={`admin-status ${
                          enquiry.status || "new"
                        }`}
                      >
                        {enquiry.status || "new"}
                      </span>
                    </td>

                    <td>{formatDate(enquiry.createdAt)}</td>
                  </tr>
                ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* FOOTER */}
      <p className="admin-dashboard-footer">
        FIREVY STUDIO ADMINISTRATION · ALL RIGHTS RESERVED
      </p>

    </div>
  );
}
