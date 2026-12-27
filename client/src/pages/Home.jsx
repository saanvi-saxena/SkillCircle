import { useState } from "react";
import {
  ArrowRight,
  BookOpen,
  Users,
  Code2,
  Star,
  Menu,
  X,
  Sparkles,
} from "lucide-react";
import "../App.css";

function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  const features = [
    {
      icon: <Users size={22} />,
      title: "Skill Exchange",
      description:
        "Teach what you know and discover people who can teach you something new.",
      number: "01",
    },
    {
      icon: <Code2 size={22} />,
      title: "Project Collaboration",
      description:
        "Find teammates, share ideas and build meaningful projects together.",
      number: "02",
    },
    {
      icon: <BookOpen size={22} />,
      title: "Learning Sessions",
      description:
        "Book peer-to-peer learning sessions and grow at your own pace.",
      number: "03",
    },
    {
      icon: <Star size={22} />,
      title: "Community Reviews",
      description:
        "Build trust through feedback, ratings and shared learning experiences.",
      number: "04",
    },
  ];

  return (
    <div className="app">
      <nav className="navbar">
        <a href="#" className="brand">
          <span className="brand-icon">
            <Sparkles size={19} />
          </span>
          SkillCircle<span className="brand-dot">.</span>
        </a>

        <button
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
        >
          {menuOpen ? <X size={23} /> : <Menu size={23} />}
        </button>

        <div className={`nav-links ${menuOpen ? "nav-open" : ""}`}>
          <a href="#features" onClick={() => setMenuOpen(false)}>
            Features
          </a>
          <a href="#about" onClick={() => setMenuOpen(false)}>
            About
          </a>
          <a href="#community" onClick={() => setMenuOpen(false)}>
            Community
          </a>
          <a href="#community" className="nav-cta" onClick={() => setMenuOpen(false)}>
            Get Started <ArrowRight size={16} />
          </a>
        </div>
      </nav>

      <main>
        <section className="hero" id="about">
          <div className="hero-content">
            <div className="eyebrow">
              <span className="status-dot"></span>
              A community built around learning
            </div>

            <h1>
              Your skills.
              <br />
              Their knowledge.
              <br />
              <span>One circle.</span>
            </h1>

            <p className="hero-description">
              A student-powered space to exchange skills, find project
              teammates and learn together. Because the best way to grow
              is to grow together.
            </p>

            <div className="hero-actions">
              <a href="#community" className="primary-button">
                Explore SkillCircle <ArrowRight size={18} />
              </a>
              <a href="#features" className="secondary-button">
                Discover features
              </a>
            </div>

            <div className="hero-note">
              <span className="note-line"></span>
              Learn. Teach. Collaborate. Grow.
            </div>
          </div>

          <div className="hero-visual">
            <div className="orbit orbit-one"></div>
            <div className="orbit orbit-two"></div>

            <div className="visual-card main-visual-card">
              <div className="visual-top">
                <span className="visual-label">THE SKILLCIRCLE WAY</span>
                <Sparkles size={18} />
              </div>

              <div className="circle-graphic">
                <div className="circle-ring ring-one"></div>
                <div className="circle-ring ring-two"></div>
                <div className="circle-center">
                  <Sparkles size={32} />
                  <span>Grow<br />Together</span>
                </div>
                <div className="orbit-node node-one">UI</div>
                <div className="orbit-node node-two">AI</div>
                <div className="orbit-node node-three">DS</div>
                <div className="orbit-node node-four">PY</div>
              </div>

              <div className="visual-bottom">
                <div>
                  <strong>Skills meet opportunity.</strong>
                  <span>Make learning collaborative.</span>
                </div>
                <ArrowRight size={20} />
              </div>
            </div>

            <div className="floating-card floating-top">
              <span className="floating-icon"><Code2 size={17} /></span>
              <div>
                <strong>Build together</strong>
                <span>Find your team</span>
              </div>
            </div>

            <div className="floating-card floating-bottom">
              <span className="floating-icon"><BookOpen size={17} /></span>
              <div>
                <strong>Learn something new</strong>
                <span>One session at a time</span>
              </div>
            </div>
          </div>
        </section>

        <section className="features-section" id="features">
          <div className="section-heading">
            <span className="section-kicker">WHAT YOU CAN DO</span>
            <h2>
              More than a platform.
              <br />
              <span>A place to level up.</span>
            </h2>
            <p>
              Everything you need to turn individual skills into shared
              opportunities.
            </p>
          </div>

          <div className="features-grid">
            {features.map((feature) => (
              <article className="feature-card" key={feature.number}>
                <div className="feature-card-top">
                  <span className="feature-icon">{feature.icon}</span>
                  <span className="feature-number">{feature.number}</span>
                </div>
                <h3>{feature.title}</h3>
                <p>{feature.description}</p>
                <span className="feature-arrow">
                  <ArrowRight size={18} />
                </span>
              </article>
            ))}
          </div>
        </section>

        <section className="community-section" id="community">
          <div className="community-content">
            <span className="section-kicker">YOUR NEXT CHAPTER STARTS HERE</span>
            <h2>
              Don't just learn.
              <br />
              <span>Be part of something.</span>
            </h2>
            <p>
              Share your knowledge, discover new skills and create
              opportunities with fellow learners.
            </p>
            <button className="primary-button" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>
              Let's get started <ArrowRight size={18} />
            </button>
          </div>
        </section>
      </main>

      <footer className="footer">
        <a href="#" className="brand">
          <span className="brand-icon"><Sparkles size={17} /></span>
          SkillCircle<span className="brand-dot">.</span>
        </a>
        <p>Learn. Teach. Collaborate. Grow.</p>
        <span>© 2026 SkillCircle</span>
      </footer>
    </div>
  );
}

export default App;