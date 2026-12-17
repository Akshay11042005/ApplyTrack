
import { useEffect, useState } from "react";
import API from "./api";
import "./App.css";

const initialForm = {
  company: "",
  role: "",
  location: "",
  jobType: "Internship",
  status: "Applied",
  applicationDate: new Date().toISOString().split("T")[0],
  jobLink: "",
  notes: "",
};

function App() {
  const [applications, setApplications] = useState([]);
  const [form, setForm] = useState(initialForm);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);

  const fetchApplications = async () => {
    try {
      setError("");
      const response = await API.get("/applications");
      const result = response.data;
      const records = Array.isArray(result)
        ? result
        : result.applications || result.data || [];

      setApplications(records);
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Unable to load applications. Check whether the backend is running."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchApplications();
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setSaving(true);
      setError("");

      if (editingId) {
        await API.put(`/applications/${editingId}`, form);
      } else {
        await API.post("/applications", form);
      }

      setForm(initialForm);
      setEditingId(null);
      setShowForm(false);
      await fetchApplications();
    } catch (err) {
      setError(
        err.response?.data?.message || "Could not save the application."
      );
    } finally {
      setSaving(false);
    }
  };

  const startEditing = (app) => {
    setEditingId(app._id);

    setForm({
      company: app.company || "",
      role: app.role || "",
      location: app.location || "",
      jobType: app.jobType || "Internship",
      status: app.status || "Applied",
      applicationDate: app.applicationDate
        ? new Date(app.applicationDate).toISOString().split("T")[0]
        : new Date().toISOString().split("T")[0],
      jobLink: app.jobLink || "",
      notes: app.notes || "",
    });

    setShowForm(true);
    setError("");
  };

  const cancelForm = () => {
    setForm(initialForm);
    setEditingId(null);
    setShowForm(false);
  };

  const updateStatus = async (id, status) => {
    try {
      setError("");
      await API.put(`/applications/${id}`, { status });
      await fetchApplications();
    } catch (err) {
      setError(
        err.response?.data?.message || "Could not update application status."
      );
    }
  };

  const deleteApplication = async (id) => {
    if (!window.confirm("Are you sure you want to delete this application?")) {
      return;
    }

    try {
      setError("");
      await API.delete(`/applications/${id}`);
      await fetchApplications();
    } catch (err) {
      setError(
        err.response?.data?.message || "Could not delete the application."
      );
    }
  };

  
const filteredApplications = applications.filter((app) => {
  const query = search.toLowerCase();

  const matchesSearch =
    app.company?.toLowerCase().includes(query) ||
    app.role?.toLowerCase().includes(query) ||
    app.location?.toLowerCase().includes(query);

  const matchesStatus =
    statusFilter === "All" || app.status === statusFilter;

  return matchesSearch && matchesStatus;
});

  const stats = {
    total: applications.length,
  applied: applications.filter((a) => a.status === "Applied").length,
  interview: applications.filter((a) => a.status === "Interview").length,
  selected: applications.filter((a) => a.status === "Selected").length,
  rejected: applications.filter((a) => a.status === "Rejected").length,
  };

  return (
    <div className="app">
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-icon">A</div>
          <span>ApplyTrack</span>
        </div>

        <nav className="navigation">
          <a href="#dashboard" className="nav-link active">
            <span>▦</span> Dashboard
          </a>
          <a href="#applications" className="nav-link">
            <span>▤</span> Applications
          </a>
        </nav>

        <div className="sidebar-bottom">
          <div className="profile-avatar">A</div>
          <div>
            <strong>My Workspace</strong>
            <small>Job Seeker</small>
          </div>
        </div>
      </aside>

      <main className="main-content" id="dashboard">
        <header className="topbar">
          <div>
            <p className="eyebrow">WORKSPACE / OVERVIEW</p>
            <h1>Dashboard</h1>
            <p className="subtitle">
              Keep track of your job applications in one place.
            </p>
          </div>

          <button
            className="primary-button"
            onClick={() => {
              cancelForm();
              setShowForm(true);
            }}
          >
            + Add Application
          </button>
        </header>

        {error && <div className="error-message">{error}</div>}

        <section className="stats-grid">
          <div className="stat-card">
            <p>Total Applications</p>
            <h2>{stats.total}</h2>
            <span>All tracked applications</span>
          </div>
          <div className="stat-card">
  <p>Rejected</p>
  <h2>{stats.rejected}</h2>
  <span>Applications not selected</span>
</div>

          <div className="stat-card">
            <p>Applied</p>
            <h2>{stats.applied}</h2>
            <span>Applications submitted</span>
          </div>

          <div className="stat-card">
            <p>Interviews</p>
            <h2>{stats.interview}</h2>
            <span>Interview opportunities</span>
          </div>

          <div className="stat-card">
            <p>Selected</p>
            <h2>{stats.selected}</h2>
            <span>Successful applications</span>
          </div>
        </section>

        {showForm && (
          <section className="form-card">
            <div className="section-heading">
              <div>
                <h2>
                  {editingId ? "Edit Application" : "Add New Application"}
                </h2>
                <p>
                  {editingId
                    ? "Update your application details."
                    : "Enter the details of the job you applied for."}
                </p>
              </div>

              <button className="close-button" onClick={cancelForm}>
                ✕
              </button>
            </div>

            <form onSubmit={handleSubmit}>
              <div className="form-grid">
                <label>
                  Company *
                  <input
                    name="company"
                    value={form.company}
                    onChange={handleChange}
                    placeholder="e.g. Oracle"
                    required
                  />
                </label>

                <label>
                  Job Role *
                  <input
                    name="role"
                    value={form.role}
                    onChange={handleChange}
                    placeholder="e.g. Software Developer Intern"
                    required
                  />
                </label>

                <label>
                  Location
                  <input
                    name="location"
                    value={form.location}
                    onChange={handleChange}
                    placeholder="e.g. Hyderabad"
                  />
                </label>

                <label>
                  Job Type
                  <select
                    name="jobType"
                    value={form.jobType}
                    onChange={handleChange}
                  >
                    <option>Internship</option>
                    <option>Full-time</option>
                    <option>Part-time</option>
                    <option>Contract</option>
                  </select>
                </label>

                <label>
                  Status
                  <select
                    name="status"
                    value={form.status}
                    onChange={handleChange}
                  >
                    <option>Applied</option>
                    <option>Interview</option>
                    <option>Selected</option>
                    <option>Rejected</option>
                  </select>
                </label>

                <label>
                  Application Date
                  <input
                    type="date"
                    name="applicationDate"
                    value={form.applicationDate}
                    onChange={handleChange}
                  />
                </label>

                <label className="full-width">
                  Job Link
                  <input
                    type="url"
                    name="jobLink"
                    value={form.jobLink}
                    onChange={handleChange}
                    placeholder="https://company.com/careers"
                  />
                </label>

                <label className="full-width">
                  Notes
                  <textarea
                    name="notes"
                    value={form.notes}
                    onChange={handleChange}
                    placeholder="Add interview details or other notes..."
                    rows="3"
                  />
                </label>
              </div>

              <div className="form-actions">
                <button
                  type="button"
                  className="secondary-button"
                  onClick={cancelForm}
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="primary-button"
                  disabled={saving}
                >
                  {saving
                    ? "Saving..."
                    : editingId
                      ? "Update Application"
                      : "Save Application"}
                </button>
              </div>
            </form>
          </section>
        )}

        <section className="applications-section" id="applications">
          <div className="section-heading">
            <div>
              <h2>Recent Applications</h2>
              <p>Manage and monitor your job application progress.</p>
            </div>

            
<div className="filter-controls">
  <select
    className="search-input"
    value={statusFilter}
    onChange={(e) => setStatusFilter(e.target.value)}
  >
    <option value="All">All Statuses</option>
    <option value="Applied">Applied</option>
    <option value="Interview">Interview</option>
    <option value="Selected">Selected</option>
    <option value="Rejected">Rejected</option>
  </select>

  <input
    className="search-input"
    type="search"
    placeholder="Search company or role..."
    value={search}
    onChange={(e) => setSearch(e.target.value)}
  />
</div>

          
          </div>

          {loading ? (
            <div className="empty-state">Loading applications...</div>
          ) : filteredApplications.length === 0 ? (
            <div className="empty-state">
              <div className="empty-icon">▤</div>
              <h3>No applications found</h3>
              <p>Add your first job application to get started.</p>

              <button
                className="primary-button"
                onClick={() => setShowForm(true)}
              >
                + Add Application
              </button>
            </div>
          ) : (
            <div className="table-wrapper">
              <table>
                <thead>
                  <tr>
                    <th>COMPANY / ROLE</th>
                    <th>LOCATION</th>
                    <th>TYPE</th>
                    <th>DATE</th>
                    <th>STATUS</th>
                    <th>ACTIONS</th>
                  </tr>
                </thead>

                <tbody>
                  {filteredApplications.map((app) => (
                    <tr key={app._id}>
                      <td>
                        <strong>{app.company}</strong>
                        <small className="role-name">{app.role}</small>
                      </td>

                      <td>{app.location || "—"}</td>
                      <td>{app.jobType || "—"}</td>

                      <td>
                        {app.applicationDate
                          ? new Date(app.applicationDate).toLocaleDateString()
                          : "—"}
                      </td>

                      <td>
                        <select
                          className={`status-select ${app.status?.toLowerCase()}`}
                          value={app.status}
                          onChange={(e) =>
                            updateStatus(app._id, e.target.value)
                          }
                        >
                          <option>Applied</option>
                          <option>Interview</option>
                          <option>Selected</option>
                          <option>Rejected</option>
                        </select>
                      </td>

                      <td>
                        <div className="action-buttons">
                          {app.jobLink && (
                            <a
                              href={app.jobLink}
                              target="_blank"
                              rel="noreferrer"
                              className="view-link"
                            >
                              View
                            </a>
                          )}

                          <button
                            className="edit-button"
                            onClick={() => startEditing(app)}
                          >
                            Edit
                          </button>

                          <button
                            className="delete-button"
                            onClick={() => deleteApplication(app._id)}
                          >
                            Delete
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>

        <footer className="footer">
          ApplyTrack © 2026 · Track your progress, achieve your goals.
        </footer>
      </main>
    </div>
  );
}

export default App;
