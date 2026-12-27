import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  Sparkles,
  LayoutDashboard,
  Users,
  Code2,
  CalendarDays,
  Star,
  UserRound,
  LogOut,
  ArrowRight,
  Search,
  Bell,
} from "lucide-react";
import "./Dashboard.css";

function Dashboard() {
  const navigate = useNavigate();

  const [user] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("skillcircle_user")) || {};
    } catch {
      return {};
    }
  });

  const handleLogout = () => {
    localStorage.removeItem("skillcircle_token");
    localStorage.removeItem("skillcircle_user");
    navigate("/login");
  };

  const features = [
    {
      icon: <Users size={23} />,
      title: "Discover Skills",
      description: "Find students who can teach what you want to learn.",
      link: "/skills",
      number: "01",
    },
    {
      icon: <Code2 size={23} />,
      title: "Project Hub",
      description: "Explore projects and find people to build with.",
      link: "/projects",
      number: "02",
    },
    {
      icon: <CalendarDays size={23} />,
      title: "Learning Sessions",
      description: "Manage your peer-to-peer learning sessions.",
      link: "/sessions",
      number: "03",
    },
    {
      icon: <Star size={23} />,
      title: "Reviews",
      description: "Explore feedback and build your learning reputation.",
      link: "/reviews",
      number: "04",
    },
  ];

  return (
    <div className="dashboard-page">
      <aside className="dashboard-sidebar">
        <Link to="/" className="dashboard-brand">
          <span className="brand-icon"><Sparkles size={19} /></span>
          SkillCircle<span className="brand-dot">.</span>
        </Link>

        <div className="sidebar-label">WORKSPACE</div>

        <nav className="sidebar-nav">
          <a href="#overview" className="sidebar-link active">
            <LayoutDashboard size={19} />
            Overview
          </a>

          <Link to="/skills" className="sidebar-link">
            <Users size={19} />
            Discover Skills
          </Link>

          <Link to="/projects" className="sidebar-link">
            <Code2 size={19} />
            Projects
          </Link>

          <Link to="/sessions" className="sidebar-link">
            <CalendarDays size={19} />
            Sessions
          </Link>

          <Link to="/reviews" className="sidebar-link">
            <Star size={19} />
            Reviews
          </Link>
        </nav>

        <div className="sidebar-bottom">
          <div className="sidebar-user">
            <div className="user-avatar">
              {(user.name || "S").charAt(0).toUpperCase()}
            </div>
            <div className="sidebar-user-info">
              <strong>{user.name || "Student"}</strong>
              <span>SkillCircle Member</span>
            </div>
          </div>

          <button className="logout-button" onClick={handleLogout}>
            <LogOut size={18} />
            Log out
          </button>
        </div>
      </aside>

      <main className="dashboard-main" id="overview">
        <header className="dashboard-header">
          <div>
            <span className="section-kicker">YOUR WORKSPACE</span>
            <h1>Dashboard</h1>
          </div>

          <div className="header-actions">
            <button className="icon-button" aria-label="Notifications">
              <Bell size={19} />
            </button>

            <Link to="/profile" className="profile-button">
              <UserRound size={18} />
              My Profile
            </Link>
          </div>
        </header>

        <section className="welcome-banner">
          <div className="welcome-content">
            <span className="welcome-tag">
              <Sparkles size={15} /> YOUR LEARNING JOURNEY
            </span>

            <h2>
              Welcome back,
              <br />
              <span>{user.name || "Learner"}!</span>
            </h2>

            <p>
              Every skill shared is an opportunity gained.
              What will you learn or create today?
            </p>

            <Link to="/skills" className="welcome-button">
              Explore your circle <ArrowRight size={17} />
            </Link>
          </div>

          <div className="welcome-art">
            <div className="welcome-orbit orbit-a"></div>
            <div className="welcome-orbit orbit-b"></div>
            <div className="welcome-center">
              <Sparkles size={35} />
              <span>Grow<br />Together</span>
            </div>
          </div>
        </section>

        <section className="dashboard-section">
          <div className="dashboard-section-heading">
            <div>
              <span className="section-kicker">YOUR COMMUNITY</span>
              <h2>Explore SkillCircle</h2>
            </div>

            <span className="section-subtitle">
              Everything starts with a connection.
            </span>
          </div>

          <div className="dashboard-feature-grid">
            {features.map((feature) => (
              <Link
                to={feature.link}
                className="dashboard-feature-card"
                key={feature.number}
              >
                <div className="dashboard-feature-top">
                  <span className="dashboard-feature-icon">
                    {feature.icon}
                  </span>
                  <span className="feature-number">{feature.number}</span>
                </div>

                <h3>{feature.title}</h3>
                <p>{feature.description}</p>

                <span className="dashboard-feature-arrow">
                  Explore <ArrowRight size={16} />
                </span>
              </Link>
            ))}
          </div>
        </section>

        <section className="dashboard-bottom-banner">
          <div>
            <span className="section-kicker">MAKE SOMETHING HAPPEN</span>
            <h2>Your next great collaboration starts here.</h2>
            <p>Bring an idea, find your people and build together.</p>
          </div>

          <Link to="/projects" className="profile-button">
            <Search size={17} />
            Find a project
          </Link>
        </section>

        <footer className="dashboard-footer">
          Learn. Teach. Collaborate. Grow.
          <span>© 2026 SkillCircle</span>
        </footer>
      </main>
    </div>
  );
}

export default Dashboard;