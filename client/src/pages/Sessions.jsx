
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowLeft,
  CalendarDays,
  Clock,
  Plus,
  X,
  BookOpen,
  CheckCircle,
  XCircle,
  LoaderCircle,
  Users,
} from "lucide-react";
import API from "../services/api";
import "./Sessions.css";

function Sessions() {
  const [sessions, setSessions] = useState([]);
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const [formData, setFormData] = useState({
    title: "",
    skill: "",
    description: "",
    teacher: "",
    scheduledAt: "",
    duration: 60,
  });

  const currentUser = JSON.parse(
    localStorage.getItem("skillcircle_user") || "{}"
  );

  const loadData = async () => {
    try {
      setLoading(true);
      setError("");

      const [sessionResponse, studentResponse] =
        await Promise.all([
          API.get("/sessions/my-sessions"),
          API.get("/skills"),
        ]);

      setSessions(
        sessionResponse.data.sessions ||
          sessionResponse.data.data ||
          []
      );

      setStudents(
        studentResponse.data.users ||
          studentResponse.data.data ||
          []
      );
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Unable to load learning sessions."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleBooking = async (e) => {
    e.preventDefault();

    try {
      setSubmitting(true);
      setMessage("");

      await API.post("/sessions", {
        ...formData,
        duration: Number(formData.duration),
        scheduledAt: new Date(
          formData.scheduledAt
        ).toISOString(),
      });

      setMessage("Learning session booked successfully!");

      setFormData({
        title: "",
        skill: "",
        description: "",
        teacher: "",
        scheduledAt: "",
        duration: 60,
      });

      setShowForm(false);
      await loadData();
    } catch (err) {
      setMessage(
        err.response?.data?.message ||
          "Unable to book this session."
      );
    } finally {
      setSubmitting(false);
    }
  };

  const updateStatus = async (sessionId, status) => {
    try {
      setMessage("");

      await API.put(`/sessions/${sessionId}/status`, {
        status,
      });

      setMessage(`Session marked as ${status}.`);
      await loadData();
    } catch (err) {
      setMessage(
        err.response?.data?.message ||
          "Unable to update session status."
      );
    }
  };

  const getOtherPerson = (session) => {
    const teacherId =
      session.teacher?._id || session.teacher;

    return teacherId === (currentUser.id || currentUser._id)
      ? session.student
      : session.teacher;
  };

  const formatDate = (date) =>
    new Date(date).toLocaleString("en-IN", {
      dateStyle: "medium",
      timeStyle: "short",
    });

  const isTeacher = (session) =>
    (session.teacher?._id || session.teacher) ===
    (currentUser.id || currentUser._id);

  return (
    <div className="sessions-page">
      <header className="sessions-header">
        <Link to="/dashboard" className="sessions-back">
          <ArrowLeft size={18} />
          Dashboard
        </Link>

        <div className="sessions-brand">
          <BookOpen size={21} />
          SkillCircle
        </div>
      </header>

      <main className="sessions-main">
        <div className="sessions-heading">
          <div>
            <span className="sessions-eyebrow">
              LEARN SOMETHING NEW
            </span>
            <h1>Learning Sessions</h1>
            <p>
              Share knowledge, schedule learning sessions and
              grow together.
            </p>
          </div>

          <button
            className="book-session-button"
            onClick={() => {
              setShowForm(!showForm);
              setMessage("");
            }}
          >
            {showForm ? <X size={18} /> : <Plus size={18} />}
            {showForm ? "Close Form" : "Book a Session"}
          </button>
        </div>

        {message && (
          <div className="session-notice">{message}</div>
        )}

        {showForm && (
          <form
            className="session-form"
            onSubmit={handleBooking}
          >
            <h2>Schedule a learning session</h2>

            <label htmlFor="session-title">Session title</label>
            <input
              id="session-title"
              name="title"
              value={formData.title}
              onChange={handleChange}
              placeholder="e.g. Introduction to React"
              required
            />

            <label htmlFor="session-skill">Skill to learn</label>
            <input
              id="session-skill"
              name="skill"
              value={formData.skill}
              onChange={handleChange}
              placeholder="e.g. React"
              required
            />

            <label htmlFor="session-teacher">
              Choose a teacher
            </label>
            <select
              id="session-teacher"
              name="teacher"
              value={formData.teacher}
              onChange={handleChange}
              required
            >
              <option value="">Select a student</option>
              {students.map((student) => (
                <option key={student._id} value={student._id}>
                  {student.name}
                </option>
              ))}
            </select>

            <label htmlFor="session-description">
              Description
            </label>
            <textarea
              id="session-description"
              name="description"
              value={formData.description}
              onChange={handleChange}
              placeholder="What would you like to learn?"
              rows={3}
            />

            <label htmlFor="session-date">
              Date and time
            </label>
            <input
              id="session-date"
              name="scheduledAt"
              type="datetime-local"
              value={formData.scheduledAt}
              onChange={handleChange}
              min={new Date(Date.now() - new Date().getTimezoneOffset() * 60000)
                .toISOString()
                .slice(0, 16)}
              required
            />

            <label htmlFor="session-duration">
              Duration
            </label>
            <select
              id="session-duration"
              name="duration"
              value={formData.duration}
              onChange={handleChange}
            >
              <option value={30}>30 minutes</option>
              <option value={60}>1 hour</option>
              <option value={90}>1.5 hours</option>
              <option value={120}>2 hours</option>
            </select>

            <button
              type="submit"
              className="book-session-button"
              disabled={submitting}
            >
              {submitting ? (
                <LoaderCircle size={18} />
              ) : (
                <CalendarDays size={18} />
              )}
              {submitting ? "Booking..." : "Confirm Booking"}
            </button>
          </form>
        )}

        <div className="sessions-section-heading">
          <div>
            <h2>Your Sessions</h2>
            <p>
              {sessions.length} session
              {sessions.length !== 1 ? "s" : ""} in your schedule
            </p>
          </div>
        </div>

        {loading ? (
          <div className="sessions-empty">
            Loading your sessions...
          </div>
        ) : error ? (
          <div className="sessions-empty session-error">
            {error}
            <button onClick={loadData}>Try again</button>
          </div>
        ) : sessions.length === 0 ? (
          <div className="sessions-empty">
            <CalendarDays size={42} />
            <h3>No sessions yet</h3>
            <p>
              Book your first learning session and start
              exchanging knowledge.
            </p>
          </div>
        ) : (
          <div className="sessions-grid">
            {sessions.map((session) => {
              const otherPerson = getOtherPerson(session);
              const teacher = isTeacher(session);

              return (
                <article
                  className="session-card"
                  key={session._id}
                >
                  <div className="session-card-top">
                    <div className="session-icon">
                      <BookOpen size={21} />
                    </div>

                    <span
                      className={`session-status ${session.status}`}
                    >
                      {session.status}
                    </span>
                  </div>

                  <h3>{session.title}</h3>
                  <p className="session-skill">
                    {session.skill}
                  </p>

                  <p className="session-description">
                    {session.description ||
                      "A SkillCircle learning session."}
                  </p>

                  <div className="session-details">
                    <span>
                      <Users size={16} />
                      {teacher ? "Student: " : "Teacher: "}
                      {otherPerson?.name || "Student"}
                    </span>

                    <span>
                      <CalendarDays size={16} />
                      {formatDate(session.scheduledAt)}
                    </span>

                    <span>
                      <Clock size={16} />
                      {session.duration} minutes
                    </span>
                  </div>

                  <div className="session-actions">
                    {session.status === "pending" && teacher && (
                      <button
                        onClick={() =>
                          updateStatus(session._id, "accepted")
                        }
                        className="accept-session-button"
                      >
                        <CheckCircle size={16} />
                        Accept
                      </button>
                    )}

                    {session.status !== "completed" &&
                      session.status !== "cancelled" && (
                        <button
                          onClick={() =>
                            updateStatus(session._id, "cancelled")
                          }
                          className="cancel-session-button"
                        >
                          <XCircle size={16} />
                          Cancel
                        </button>
                      )}

                    {session.status === "accepted" && (
                      <button
                        onClick={() =>
                          updateStatus(session._id, "completed")
                        }
                        className="complete-session-button"
                      >
                        <CheckCircle size={16} />
                        Complete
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

export default Sessions;
