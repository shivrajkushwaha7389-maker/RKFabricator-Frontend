
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "../../styles/AdminDashboard.css";
import "../../styles/ManageProjects.css";

const BACKEND_URL = (import.meta.env.VITE_API_URL || "").replace(/\/$/, "");
const API = `${BACKEND_URL}/api/admin/projects`;

function ManageProjects() {
  const [projects, setProjects] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [filter, setFilter] = useState("ALL");
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);

  const initialForm = {
    title: "",
    category: "Building",
    clientName: "",
    location: "",
    startDate: "",
    expectedEndDate: "",
    status: "UPCOMING",
    progress: 0,
    description: ""
  };

  const [form, setForm] = useState(initialForm);
  const [images, setImages] = useState([]);

  // GET PROJECT IMAGE URL
  const getImageUrl = (path) => {
    if (!path) return "";

    if (path.startsWith("http://") || path.startsWith("https://")) {
      return path.replace("http://localhost:8080", BACKEND_URL);
    }

    return `${BACKEND_URL}${path.startsWith("/") ? "" : "/"}${path}`;
  };

  // LOAD ALL PROJECTS
  const loadProjects = async () => {
    try {
      setLoading(true);

      const response = await fetch(API, {
        method: "GET",
        credentials: "include"
      });

      if (!response.ok) {
        throw new Error(`Projects API Error: ${response.status}`);
      }

      const data = await response.json();
      setProjects(Array.isArray(data) ? data : []);

    } catch (error) {
      console.error("Projects loading error:", error);
      alert("Projects load nahi ho pa rahe. Backend API check karo.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadProjects();
  }, []);

  // HANDLE FORM INPUT
  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((prev) => {
      const updated = { ...prev, [name]: value };

      if (name === "status" && value === "COMPLETED") {
        updated.progress = 100;
      }

      return updated;
    });
  };

  // OPEN ADD FORM
  const openAddForm = () => {
    setEditingId(null);
    setForm({ ...initialForm });
    setImages([]);
    setShowForm(true);
  };

  // OPEN EDIT FORM
  const openEditForm = (project) => {
    setEditingId(project.id);

    setForm({
      title: project.title || "",
      category: project.category || "Building",
      clientName: project.clientName || "",
      location: project.location || "",
      startDate: project.startDate || "",
      expectedEndDate: project.expectedEndDate || "",
      status: project.status || "UPCOMING",
      progress: project.progress ?? 0,
      description: project.description || ""
    });

    setImages([]);
    setShowForm(true);
  };

  // ADD / UPDATE PROJECT
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (saving) return;

    const projectData = {
      ...form,
      progress: Number(form.progress),
      status: form.status
    };

    if (projectData.status === "COMPLETED") {
      projectData.progress = 100;
    }

    const formData = new FormData();

    formData.append(
      "project",
      new Blob([JSON.stringify(projectData)], {
        type: "application/json"
      })
    );

    Array.from(images).forEach((image) => {
      formData.append("images", image);
    });

    try {
      setSaving(true);

      const response = await fetch(
        editingId ? `${API}/${editingId}` : API,
        {
          method: editingId ? "PUT" : "POST",
          credentials: "include",
          body: formData
        }
      );

      if (!response.ok) {
        const message = await response.text();
        throw new Error(message || `API Error: ${response.status}`);
      }

      alert(
        editingId
          ? "Project updated successfully!"
          : "Project added successfully!"
      );

      setShowForm(false);
      setForm({ ...initialForm });
      setImages([]);
      setEditingId(null);

      await loadProjects();

    } catch (error) {
      console.error("Project save error:", error);
      alert(error.message || "Project save nahi hua!");
    } finally {
      setSaving(false);
    }
  };

  // DELETE PROJECT
  const deleteProject = async (id) => {
    if (!window.confirm("Kya aap ye project delete karna chahte hain?")) {
      return;
    }

    try {
      const response = await fetch(`${API}/${id}`, {
        method: "DELETE",
        credentials: "include"
      });

      if (!response.ok) {
        throw new Error(`Delete Error: ${response.status}`);
      }

      alert("Project deleted successfully!");

      await loadProjects();

    } catch (error) {
      console.error("Project delete error:", error);
      alert("Project delete nahi hua!");
    }
  };

  // FILTER PROJECTS
  const filteredProjects =
    filter === "ALL"
      ? projects
      : projects.filter((project) => project.status === filter);

  // PROJECT COUNTS
  const totalOngoing = projects.filter(
    (p) => p.status === "ONGOING"
  ).length;

  const totalCompleted = projects.filter(
    (p) => p.status === "COMPLETED"
  ).length;

  const totalUpcoming = projects.filter(
    (p) => p.status === "UPCOMING"
  ).length;

  return (
    <div className="admin-dashboard">

      {/* ADMIN SIDEBAR */}
      <aside className="admin-sidebar">
        <h2>RK FABRICATOR</h2>

        <Link to="/admin/profile">Profile</Link>

        <Link to="/admin/dashboard">Dashboard</Link>

        <Link to="/admin/requests">Manage Requests</Link>

        <Link to="/admin/feedback">Manage Feedback</Link>

        <Link to="/admin/projects" className="active">
          Manage Projects
        </Link>

        <Link
          to="/admin/login"
          className="admin-logout"
          onClick={() => sessionStorage.removeItem("adminLoggedIn")}
        >
          Logout
        </Link>
      </aside>

      {/* MAIN PROJECT CONTENT */}
      <main className="admin-main manage-projects">

        {/* HEADER */}
        <div className="projects-header">
          <div>
            <h1>Project Management</h1>
            <p>Manage and track all RK Fabricator projects</p>
          </div>

          <button
            className="add-project-btn"
            onClick={openAddForm}
          >
            + Add New Project
          </button>
        </div>

        {/* PROJECT STATS */}
        <div className="project-stats">

          <div className="project-stat">
            <span>Total Projects</span>
            <h2>{projects.length}</h2>
          </div>

          <div className="project-stat">
            <span>Ongoing Projects</span>
            <h2>{totalOngoing}</h2>
          </div>

          <div className="project-stat">
            <span>Completed Projects</span>
            <h2>{totalCompleted}</h2>
          </div>

          <div className="project-stat">
            <span>Upcoming Projects</span>
            <h2>{totalUpcoming}</h2>
          </div>

        </div>

        {/* PROJECT FILTER */}
        <div className="projects-toolbar">
          <h2>All Projects</h2>

          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
          >
            <option value="ALL">All Projects</option>
            <option value="ONGOING">Ongoing</option>
            <option value="COMPLETED">Completed</option>
            <option value="UPCOMING">Upcoming</option>
          </select>
        </div>

        {/* PROJECT LIST */}
        {loading ? (
          <p>Loading projects...</p>
        ) : filteredProjects.length === 0 ? (

          <div className="empty-projects">
            <h3>No Projects Found</h3>
            <p>Start by adding your first project.</p>

            <button onClick={openAddForm}>
              Add Project
            </button>
          </div>

        ) : (

          <div className="projects-grid">

            {filteredProjects.map((project) => (

              <div className="project-card" key={project.id}>

                {/* PROJECT IMAGES */}
                {project.imagePaths?.length > 0 ? (

                  <div className="project-images">

                    {project.imagePaths.map((path, index) => (

                      <img
                        key={index}
                        src={getImageUrl(path)}
                        alt={`${project.title} - ${index + 1}`}
                        loading="lazy"
                        onError={(e) => {
                          console.error("Image loading failed:", e.target.src);
                          e.target.style.visibility = "hidden";
                        }}
                      />

                    ))}

                  </div>

                ) : (

                  <div className="project-no-image">
                    No Project Image
                  </div>

                )}

                {/* PROJECT DETAILS */}
                <div className="project-card-body">

                  <div className="project-card-top">

                    <span className="project-category">
                      {project.category}
                    </span>

                    <span
                      className={`project-status ${project.status?.toLowerCase()}`}
                    >
                      {project.status}
                    </span>

                  </div>

                  <h3>{project.title}</h3>

                  <p>
                    {project.description || "No description available."}
                  </p>

                  <div className="project-details">
                    <span>
                      Client: {project.clientName || "N/A"}
                    </span>

                    <span>
                      Location: {project.location || "N/A"}
                    </span>
                  </div>

                  {/* PROJECT PROGRESS */}
                  <div className="progress-info">
                    <span>Project Progress</span>

                    <strong>
                      {project.progress || 0}%
                    </strong>
                  </div>

                  <div className="progress-track">
                    <div
                      className="progress-fill"
                      style={{
                        width: `${Math.max(
                          0,
                          Math.min(100, Number(project.progress) || 0)
                        )}%`
                      }}
                    />
                  </div>

                  {/* ACTION BUTTONS */}
                  <div className="project-actions">

                    <button
                      onClick={() => openEditForm(project)}
                    >
                      Edit
                    </button>

                    <button
                      className="delete-project-btn"
                      onClick={() => deleteProject(project.id)}
                    >
                      Delete
                    </button>

                  </div>

                </div>

              </div>

            ))}

          </div>

        )}

        {/* ADD / EDIT PROJECT MODAL */}
        {showForm && (

          <div className="project-modal">

            <div className="project-form-container">

              <div className="project-form-header">

                <h2>
                  {editingId ? "Edit Project" : "Add New Project"}
                </h2>

                <button
                  type="button"
                  onClick={() => setShowForm(false)}
                >
                  ×
                </button>

              </div>

              <form onSubmit={handleSubmit}>

                <div className="project-form-grid">

                  {/* PROJECT NAME */}
                  <div className="form-group">
                    <label>Project Name *</label>

                    <input
                      name="title"
                      value={form.title}
                      onChange={handleChange}
                      placeholder="Enter project name"
                      required
                    />
                  </div>

                  {/* CATEGORY */}
                  <div className="form-group">
                    <label>Category *</label>

                    <select
                      name="category"
                      value={form.category}
                      onChange={handleChange}
                      required
                    >
                      <option>Building</option>
                      <option>Fabrication</option>
                      <option>Lift</option>
                      <option>Road</option>
                      <option>Electrician</option>
                    </select>
                  </div>

                  {/* CLIENT NAME */}
                  <div className="form-group">
                    <label>Client Name</label>

                    <input
                      name="clientName"
                      value={form.clientName}
                      onChange={handleChange}
                      placeholder="Enter client name"
                    />
                  </div>

                  {/* LOCATION */}
                  <div className="form-group">
                    <label>Location</label>

                    <input
                      name="location"
                      value={form.location}
                      onChange={handleChange}
                      placeholder="Enter location"
                    />
                  </div>

                  {/* START DATE */}
                  <div className="form-group">
                    <label>Start Date</label>

                    <input
                      type="date"
                      name="startDate"
                      value={form.startDate}
                      onChange={handleChange}
                    />
                  </div>

                  {/* EXPECTED END DATE */}
                  <div className="form-group">
                    <label>Expected End Date</label>

                    <input
                      type="date"
                      name="expectedEndDate"
                      value={form.expectedEndDate}
                      onChange={handleChange}
                    />
                  </div>

                  {/* PROJECT STATUS */}
                  <div className="form-group">
                    <label>Project Status</label>

                    <select
                      name="status"
                      value={form.status}
                      onChange={handleChange}
                    >
                      <option value="UPCOMING">Upcoming</option>
                      <option value="ONGOING">Ongoing</option>
                      <option value="COMPLETED">Completed</option>
                    </select>
                  </div>

                  {/* PROJECT PROGRESS */}
                  <div className="form-group">
                    <label>Progress (%)</label>

                    <input
                      type="number"
                      name="progress"
                      min="0"
                      max="100"
                      value={form.progress}
                      disabled={form.status === "COMPLETED"}
                      onChange={handleChange}
                    />
                  </div>

                  {/* DESCRIPTION */}
                  <div className="form-group full-width">
                    <label>Project Description</label>

                    <textarea
                      name="description"
                      value={form.description}
                      onChange={handleChange}
                      rows="4"
                      placeholder="Describe your project..."
                    />
                  </div>

                  {/* PROJECT PHOTOS */}
                  <div className="form-group full-width">
                    <label>Project Photos</label>

                    <input
                      type="file"
                      accept="image/jpeg,image/png,image/webp"
                      multiple
                      onChange={(e) => setImages(e.target.files)}
                    />

                    <small>
                      You can select multiple JPG, PNG or WEBP images.
                    </small>

                    {editingId && (
                      <small>
                        Select new photos to replace the existing photos.
                      </small>
                    )}
                  </div>

                </div>

                {/* FORM BUTTONS */}
                <div className="project-form-actions">

                  <button
                    type="button"
                    className="cancel-btn"
                    onClick={() => setShowForm(false)}
                    disabled={saving}
                  >
                    Cancel
                  </button>

                  <button
                    type="submit"
                    className="save-project-btn"
                    disabled={saving}
                  >
                    {saving
                      ? "Saving..."
                      : editingId
                        ? "Update Project"
                        : "Save Project"}
                  </button>

                </div>

              </form>

            </div>

          </div>

        )}

      </main>

    </div>
  );
}

export default ManageProjects;
