
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowLeft,
  Plus,
  Code2,
  Users,
  X,
  Search,
  FolderKanban,
  LoaderCircle,
} from "lucide-react";
import API from "../services/api";
import "./Projects.css";

function Projects() {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [message, setMessage] = useState("");

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    skillsRequired: "",
  });

  const loadProjects = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await API.get("/projects");
      const data = response.data;

      setProjects(
        data.projects || data.data || []
      );
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Unable to load projects. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadProjects();
  }, []);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleCreateProject = async (e) => {
    e.preventDefault();

    try {
      setSubmitting(true);
      setMessage("");

      const payload = {
        title: formData.title.trim(),
        description: formData.description.trim(),
        skillsRequired: formData.skillsRequired
          .split(",")
          .map((skill) => skill.trim())
          .filter(Boolean),
      };

      const response = await API.post("/projects", payload);

      setMessage(
        response.data.message || "Project created successfully!"
      );

      setFormData({
        title: "",
        description: "",
        skillsRequired: "",
      });

      setShowForm(false);
      await loadProjects();
    } catch (err) {
      setMessage(
        err.response?.data?.message ||
          "Could not create project. Please try again."
      );
    } finally {
      setSubmitting(false);
    }
  };

  const handleJoinProject = async (projectId) => {
    try {
      setMessage("");

      const response = await API.post(
        `/projects/${projectId}/join`
      );

      setMessage(
        response.data.message || "You joined the project!"
      );

      await loadProjects();
    } catch (err) {
      setMessage(
        err.response?.data?.message ||
          "Unable to join this project."
      );
    }
  };

  const filteredProjects = projects.filter((project) => {
    const query = search.toLowerCase();

    return (
      project.title?.toLowerCase().includes(query) ||
      project.description?.toLowerCase().includes(query) ||
      project.skillsRequired?.some((skill) =>
        skill.toLowerCase().includes(query)
      )
    );
  });

  const currentUser = JSON.parse(
    localStorage.getItem("skillcircle_user") || "{}"
  );

  return (
    <div className="projects-page">
      <header className="projects-header">
        <Link to="/dashboard" className="projects-back">
          <ArrowLeft size={18} />
          Dashboard
        </Link>

        <div className="projects-brand">
          <Code2 size={21} />
          SkillCircle
        </div>
      </header>

      <main className="projects-main">
        <div className="projects-heading">
          <div>
            <span className="projects-eyebrow">
              BUILD SOMETHING TOGETHER
            </span>
            <h1>Project Hub</h1>
            <p>
              Find teammates, share ideas and turn your ideas
              into real projects.
            </p>
          </div>

          <button
            className="create-project-button"
            onClick={() => {
              setShowForm(!showForm);
              setMessage("");
            }}
          >
            {showForm ? <X size={18} /> : <Plus size={18} />}
            {showForm ? "Close Form" : "Create Project"}
          </button>
        </div>

        {message && (
          <div className="project-notice">{message}</div>
        )}

        {showForm && (
          <form
            className="project-form"
            onSubmit={handleCreateProject}
          >
            <h2>Create a new project</h2>

            <label htmlFor="project-title">Project title</label>
            <input
              id="project-title"
              name="title"
              value={formData.title}
              onChange={handleChange}
              placeholder="e.g. AI Study Buddy"
              maxLength={100}
              required
            />

            <label htmlFor="project-description">
              Description
            </label>
            <textarea
              id="project-description"
              name="description"
              value={formData.description}
              onChange={handleChange}
              placeholder="Describe your idea and what you want to build..."
              maxLength={1000}
              rows={4}
              required
            />

            <label htmlFor="project-skills">
              Skills required
            </label>
            <input
              id="project-skills"
              name="skillsRequired"
              value={formData.skillsRequired}
              onChange={handleChange}
              placeholder="React, Python, UI/UX (comma separated)"
            />

            <button
              type="submit"
              className="create-project-button"
              disabled={submitting}
            >
              {submitting ? (
                <LoaderCircle size={18} />
              ) : (
                <Plus size={18} />
              )}
              {submitting ? "Creating..." : "Publish Project"}
            </button>
          </form>
        )}

        <div className="projects-search">
          <Search size={19} />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search projects or required skills..."
          />
        </div>

        <div className="projects-section-heading">
          <div>
            <h2>Explore Projects</h2>
            <p>
              {filteredProjects.length} project
              {filteredProjects.length !== 1 ? "s" : ""} found
            </p>
          </div>
        </div>

        {loading ? (
          <div className="projects-empty">
            Loading projects...
          </div>
        ) : error ? (
          <div className="projects-empty project-error">
            {error}
            <button onClick={loadProjects}>Try again</button>
          </div>
        ) : filteredProjects.length === 0 ? (
          <div className="projects-empty">
            <FolderKanban size={42} />
            <h3>No projects found</h3>
            <p>
              Be the first to create a project and find your team!
            </p>
          </div>
        ) : (
          <div className="projects-grid">
            {filteredProjects.map((project) => {
              const members = project.members || [];
              const isMember = members.some(
                (member) =>
                  (member._id || member) === currentUser.id ||
                  (member._id || member) === currentUser._id
              );

              const isCreator =
                (project.createdBy?._id || project.createdBy) ===
                (currentUser.id || currentUser._id);

              return (
                <article
                  className="project-card"
                  key={project._id}
                >
                  <div className="project-card-top">
                    <div className="project-icon">
                      <Code2 size={22} />
                    </div>
                    <span
                      className={`project-status ${project.status}`}
                    >
                      {project.status || "open"}
                    </span>
                  </div>

                  <h3>{project.title}</h3>
                  <p className="project-description">
                    {project.description}
                  </p>

                  <div className="required-skills">
                    <span>Skills Required</span>
                    <div>
                      {project.skillsRequired?.length ? (
                        project.skillsRequired.map(
                          (skill, index) => (
                            <small key={index}>{skill}</small>
                          )
                        )
                      ) : (
                        <small>Open to everyone</small>
                      )}
                    </div>
                  </div>

                  <div className="project-card-footer">
                    <div className="project-members">
                      <Users size={16} />
                      {members.length} member
                      {members.length !== 1 ? "s" : ""}
                    </div>

                    {isMember || isCreator ? (
                      <span className="joined-label">
                        {isCreator ? "Creator" : "Joined"}
                      </span>
                    ) : (
                      <button
                        onClick={() =>
                          handleJoinProject(project._id)
                        }
                        disabled={project.status !== "open"}
                        className="join-project-button"
                      >
                        Join Project
                      </button>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </main>
    </div>
  );
}

export default Projects;
