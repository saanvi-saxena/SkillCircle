
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowLeft,
  Search,
  Users,
  Sparkles,
  BookOpen,
  GraduationCap,
  RefreshCw,
} from "lucide-react";
import API from "../services/api";
import "./DiscoverSkills.css";

function DiscoverSkills() {
  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState("");
  const [activeTab, setActiveTab] = useState("all");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadUsers = async (type = "all", skill = "") => {
    try {
      setLoading(true);
      setError("");

      let response;

      if (type === "matches") {
        response = await API.get("/skills/matches");
      } else if (type === "search" && skill.trim()) {
        response = await API.get(
          `/skills/search?skill=${encodeURIComponent(skill.trim())}`
        );
      } else {
        response = await API.get("/skills");
      }

      const data = response.data;
      const result =
        data.users || data.matches || data.matchingUsers || [];

      setUsers(Array.isArray(result) ? result : []);
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Unable to load students. Please try again."
      );
      setUsers([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadUsers("all");
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    setActiveTab("all");
    loadUsers(search.trim() ? "search" : "all", search);
  };

  const handleTabChange = (tab) => {
    setActiveTab(tab);
    setSearch("");
    loadUsers(tab);
  };

  return (
    <div className="discover-page">
      <header className="discover-header">
        <Link to="/dashboard" className="back-link">
          <ArrowLeft size={18} />
          Dashboard
        </Link>

        <div className="discover-brand">
          <Sparkles size={20} />
          SkillCircle
        </div>
      </header>

      <main className="discover-main">
        <div className="discover-heading">
          <span className="section-eyebrow">GROW TOGETHER</span>
          <h1>Discover Skills</h1>
          <p>
            Find students who can teach you something new and share
            what you already know.
          </p>
        </div>

        <form className="skill-search" onSubmit={handleSearch}>
          <Search size={20} />
          <input
            type="text"
            placeholder="Search skills, e.g. Python, React, Java..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <button type="submit">Search</button>
        </form>

        <div className="discover-tabs">
          <button
            className={activeTab === "all" ? "active" : ""}
            onClick={() => handleTabChange("all")}
          >
            <Users size={17} />
            All Students
          </button>

          <button
            className={activeTab === "matches" ? "active" : ""}
            onClick={() => handleTabChange("matches")}
          >
            <Sparkles size={17} />
            My Matches
          </button>
        </div>

        <div className="results-heading">
          <div>
            <h2>
              {activeTab === "matches"
                ? "Your Skill Matches"
                : "Community Members"}
            </h2>
            <p>Connect, exchange knowledge and grow together.</p>
          </div>

          <button
            className="refresh-button"
            onClick={() => loadUsers(activeTab)}
            title="Refresh students"
          >
            <RefreshCw size={17} />
          </button>
        </div>

        {loading ? (
          <div className="discover-message">
            Loading students...
          </div>
        ) : error ? (
          <div className="discover-message error-message">
            {error}
            <button onClick={() => loadUsers(activeTab)}>
              Try again
            </button>
          </div>
        ) : users.length === 0 ? (
          <div className="discover-empty">
            <Users size={38} />
            <h3>No students found yet</h3>
            <p>
              {activeTab === "matches"
                ? "Your mutual matches will appear here when students have complementary skills."
                : "Try another skill search or check back when more students join."}
            </p>
          </div>
        ) : (
          <div className="student-grid">
            {users.map((user) => (
              <article className="student-card" key={user._id}>
                <div className="student-card-top">
                  <div className="student-avatar">
                    {user.profileImage ? (
                      <img
                        src={user.profileImage}
                        alt={user.name}
                      />
                    ) : (
                      user.name?.charAt(0).toUpperCase() || "S"
                    )}
                  </div>

                  <div className="student-info">
                    <h3>{user.name}</h3>
                    <span>SkillCircle Member</span>
                  </div>
                </div>

                <p className="student-bio">
                  {user.bio || "Ready to learn and share new skills."}
                </p>

                <div className="student-skills">
                  <div className="skill-group">
                    <span>
                      <GraduationCap size={15} />
                      Can Teach
                    </span>
                    <div className="skill-tags">
                      {user.skillsToTeach?.length ? (
                        user.skillsToTeach.map((skill, index) => (
                          <span key={index}>{skill}</span>
                        ))
                      ) : (
                        <small>Not added yet</small>
                      )}
                    </div>
                  </div>

                  <div className="skill-group">
                    <span>
                      <BookOpen size={15} />
                      Wants to Learn
                    </span>
                    <div className="skill-tags">
                      {user.skillsToLearn?.length ? (
                        user.skillsToLearn.map((skill, index) => (
                          <span key={index}>{skill}</span>
                        ))
                      ) : (
                        <small>Not added yet</small>
                      )}
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}

export default DiscoverSkills;
