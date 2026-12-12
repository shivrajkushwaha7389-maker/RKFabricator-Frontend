
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "../../styles/Projects.css";
const BACKEND_URL = import.meta.env.VITE_API_URL;

const API = `${BACKEND_URL}/api/admin/projects`;
const IMAGE_URL = BACKEND_URL;

function Projects() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const categories = [
    "All",
    "Building",
    "Fabrication",
    "Lift",
    "Road"
  ];

  // FETCH PROJECTS FROM BACKEND
  useEffect(() => {
    const loadProjects = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await fetch(API);

        if (!response.ok) {
          throw new Error(`API Error: ${response.status}`);
        }

        const data = await response.json();

        console.log("Projects Loaded:", data);

        if (!Array.isArray(data)) {
          throw new Error("Invalid project data received");
        }

        setProjects(data);

      } catch (err) {
        console.error("Projects Loading Error:", err);
        setError("Projects abhi available nahi hain.");
      } finally {
        setLoading(false);
      }
    };

    loadProjects();
  }, []);

  // CATEGORY FILTER
  const filteredProjects =
    activeCategory === "All"
      ? projects
      : projects.filter(
          (project) =>
            project.category?.toLowerCase() ===
            activeCategory.toLowerCase()
        );

  return (
    <div className="projects-page">

      {/* HERO SECTION */}
      <section className="projects-hero">
        <span>OUR WORK & EXPERIENCE</span>

        <h1>Our Projects</h1>

        <p>
          Explore our completed projects and see the quality
          of work delivered by RK Fabricator.
        </p>

        <Link to="/contact" className="project-hero-btn">
          Start Your Project
        </Link>
      </section>

      {/* PROJECT GALLERY */}
      <section className="projects-gallery-section">

        <div className="projects-heading">
          <span>OUR PORTFOLIO</span>

          <h2>Explore Our Latest Work</h2>

          <p>
            A collection of our construction, road,
            fabrication and lift projects.
          </p>
        </div>

        {/* CATEGORY FILTERS */}
        <div className="project-filters">
          {categories.map((category) => (
            <button
              key={category}
              className={
                activeCategory === category ? "active" : ""
              }
              onClick={() => setActiveCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>

        {/* PROJECT COUNT */}
        {!loading && !error && (
          <p className="project-count">
            Showing {filteredProjects.length} Projects
          </p>
        )}

        {/* LOADING */}
        {loading && (
          <p className="projects-message">
            Loading projects...
          </p>
        )}

        {/* ERROR */}
        {!loading && error && (
          <p className="projects-message">
            {error}
          </p>
        )}

        {/* EMPTY PROJECTS */}
        {!loading && !error && filteredProjects.length === 0 && (
          <div className="projects-message">
            No projects available in this category.
          </div>
        )}

        {/* PROJECT CARDS */}
        {!loading && !error && filteredProjects.length > 0 && (
          <div className="projects-grid">

            {filteredProjects.map((project) => (
              <div className="project-card" key={project.id}>

                {/* PROJECT IMAGES */}
                <div className="project-image">

                  {project.imagePaths?.length > 0 ? (
                    <div className="public-project-gallery">

                      {project.imagePaths.map((path, index) => (
                        <img
                          key={`${project.id}-${index}`}
                          src={`${IMAGE_URL}${path}`}
                          alt={`${project.title} ${index + 1}`}
                          onError={(e) => {
                            e.currentTarget.style.display = "none";
                          }}
                        />
                      ))}

                    </div>
                  ) : (
                    <div className="project-image-placeholder">
                      <span>Photo Coming Soon</span>
                    </div>
                  )}

                  <span className="project-category">
                    {project.category}
                  </span>

                </div>

                {/* PROJECT DETAILS */}
                <div className="project-details">

                  <h3>{project.title}</h3>

                  <p>
                    {project.description ||
                      "Quality work by RK Fabricator."}
                  </p>

                  {project.location && (
                    <p>
                      Location: {project.location}
                    </p>
                  )}

                  {project.status && (
                    <p>
                      Status: {project.status}
                    </p>
                  )}

                  {project.progress !== undefined && (
                    <p>
                      Progress: {project.progress}%
                    </p>
                  )}

                  <Link
                    to="/contact"
                    state={{ service: project.title }}
                  >
                    Enquire About This Work →
                  </Link>

                </div>

              </div>
            ))}

          </div>
        )}

      </section>

      {/* CONTACT SECTION */}
      <section className="projects-cta">

        <h2>Have a Project in Mind?</h2>

        <p>
          Let's discuss your requirements and build
          something great together.
        </p>

        <Link to="/contact">
          Contact Us
        </Link>

      </section>

    </div>
  );
}

export default Projects;
