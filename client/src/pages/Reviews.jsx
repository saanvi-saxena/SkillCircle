
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowLeft,
  Star,
  MessageSquare,
  Send,
  LoaderCircle,
} from "lucide-react";
import API from "../services/api";
import "./Reviews.css";

function Reviews() {
  const [sessions, setSessions] = useState([]);
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");
  const [selectedSession, setSelectedSession] = useState("");
  const [writtenReviews, setWrittenReviews] = useState([]);

  const currentUser = JSON.parse(
    localStorage.getItem("skillcircle_user") || "{}"
  );

  const userId = currentUser.id || currentUser._id;

  const loadData = async () => {
    try {
      setLoading(true);
      setError("");

      const [sessionResponse, reviewResponse, writtenResponse] =
        await Promise.all([
            API.get("/sessions/my-sessions"),
            API.get(`/reviews/${userId}`),
            API.get("/reviews/my-written"),
        ]);

      setSessions(
        sessionResponse.data.sessions ||
          sessionResponse.data.data ||
          []
      );

      setReviews(
        reviewResponse.data.reviews ||
          reviewResponse.data.data ||
          []
      );

      setWrittenReviews(
        writtenResponse.data.reviews || []
        );

    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Unable to load reviews."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (userId) loadData();
  }, []);

  const completedSessions = sessions.filter(
    (session) =>
      session.status === "completed" &&
      (session.student?._id || session.student) === userId
  );

  const alreadyReviewed = (sessionId) =>
    reviews.some(
      (review) =>
        (review.session?._id || review.session) === sessionId
    );

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!selectedSession) {
      setMessage("Please select a completed session.");
      return;
    }

    try {
      setSubmitting(true);
      setMessage("");

      await API.post("/reviews", {
        sessionId: selectedSession,
        rating,
        comment,
        });

      setMessage("Your review was submitted successfully!");
      setSelectedSession("");
      setRating(5);
      setComment("");

      await loadData();
    } catch (err) {
      setMessage(
        err.response?.data?.message ||
          "Unable to submit your review."
      );
    } finally {
      setSubmitting(false);
    }
  };

  const averageRating =
    reviews.length > 0
      ? (
          reviews.reduce(
            (total, review) => total + review.rating,
            0
          ) / reviews.length
        ).toFixed(1)
      : "0.0";

  return (
    <div className="reviews-page">
      <header className="reviews-header">
        <Link to="/dashboard" className="reviews-back">
          <ArrowLeft size={18} />
          Dashboard
        </Link>

        <div className="reviews-brand">
          <Star size={21} />
          SkillCircle
        </div>
      </header>

      <main className="reviews-main">
        <div className="reviews-heading">
          <span className="reviews-eyebrow">
            SHARE YOUR EXPERIENCE
          </span>
          <h1>Reviews & Ratings</h1>
          <p>
            Appreciate great teaching and help other students
            find the right learning partners.
          </p>
        </div>

        {message && (
          <div className="reviews-notice">{message}</div>
        )}

        <section className="reviews-stats">
          <div className="review-stat-card">
            <Star size={25} />
            <div>
              <strong>{averageRating}</strong>
              <span>Average rating received</span>
            </div>
          </div>

          <div className="review-stat-card">
            <MessageSquare size={25} />
            <div>
              <strong>{reviews.length}</strong>
              <span>Reviews received</span>
            </div>
          </div>

          <div className="review-stat-card">
            <Star size={25} />
            <div>
              <strong>{completedSessions.length}</strong>
              <span>Completed sessions to review</span>
            </div>
          </div>
        </section>

        <section className="write-review-section">
          <div className="reviews-section-heading">
            <h2>Write a Review</h2>
            <p>
              Only completed sessions are eligible for reviews.
            </p>
          </div>

          {loading ? (
            <div className="reviews-empty">
              Loading your sessions...
            </div>
          ) : error ? (
            <div className="reviews-empty">
              {error}
              <button onClick={loadData}>Try again</button>
            </div>
          ) : completedSessions.length === 0 ? (
            <div className="reviews-empty">
              <MessageSquare size={38} />
              <h3>No completed sessions yet</h3>
              <p>
                Complete a learning session to share your
                experience with its teacher.
              </p>
            </div>
          ) : (
            <form
              className="review-form"
              onSubmit={handleSubmit}
            >
              <label htmlFor="review-session">
                Select a completed session
              </label>

              <select
                id="review-session"
                value={selectedSession}
                onChange={(e) =>
                  setSelectedSession(e.target.value)
                }
                required
              >
                <option value="">Choose a session</option>

                {completedSessions
                  .filter(
                    (session) => !alreadyReviewed(session._id)
                  )
                  .map((session) => (
                    <option
                      key={session._id}
                      value={session._id}
                    >
                      {session.title} —{" "}
                      {session.teacher?.name || "Teacher"}
                    </option>
                  ))}
              </select>

              <label>Your rating</label>

              <div className="rating-selector">
                {[1, 2, 3, 4, 5].map((value) => (
                  <button
                    type="button"
                    key={value}
                    className={
                      value <= rating ? "star-active" : ""
                    }
                    onClick={() => setRating(value)}
                    aria-label={`Rate ${value} out of 5`}
                  >
                    <Star
                      size={29}
                      fill={
                        value <= rating
                          ? "currentColor"
                          : "none"
                      }
                    />
                  </button>
                ))}
                <span>{rating}/5</span>
              </div>

              <label htmlFor="review-comment">
                Your feedback
              </label>

              <textarea
                id="review-comment"
                rows={4}
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                placeholder="Share what you learned..."
                maxLength={500}
              />

              <button
                type="submit"
                className="submit-review-button"
                disabled={submitting || !selectedSession}
              >
                {submitting ? (
                  <LoaderCircle size={18} />
                ) : (
                  <Send size={17} />
                )}
                {submitting ? "Submitting..." : "Submit Review"}
              </button>
            </form>
          )}
        </section>

        <section className="received-reviews-section">
          <div className="reviews-section-heading">
            <h2>Reviews Received</h2>
            <p>Feedback from your learning community.</p>
          </div>

          {reviews.length === 0 ? (
            <div className="reviews-empty">
              <Star size={35} />
              <h3>No reviews received yet</h3>
              <p>
                Reviews from other students will appear here.
              </p>
            </div>
          ) : (
            <div className="received-reviews-grid">
              {reviews.map((review) => (
                <article
                  className="received-review-card"
                  key={review._id}
                >
                  <div className="received-review-top">
                    <strong>
                      {review.reviewer?.name || "Student"}
                    </strong>

                    <span className="review-stars">
                      {"★".repeat(review.rating)}
                      {"☆".repeat(5 - review.rating)}
                    </span>
                  </div>

                  <p>{review.comment || "Great session!"}</p>

                  <span className="review-session-name">
                    {review.session?.title || "Learning Session"}
                  </span>
                </article>
              ))}
            </div>
            )}
        </section>

        {/* Reviews I've Written */}
        <section className="reviews-section">
          <h2>Reviews I've Written</h2>
          <p>Feedback you have shared with other students.</p>

          {writtenReviews.length === 0 ? (
            <div className="reviews-empty">
              <Star size={35} />
              <h3>You haven't written any reviews yet</h3>
              <p>
                Reviews you submit after completed sessions will appear here.
              </p>
            </div>
          ) : (
            <div className="received-reviews-grid">
              {writtenReviews.map((review) => (
                <article
                  className="received-review-card"
                  key={review._id}
                >
                  <div className="received-review-top">
                    <strong>
                      {review.reviewee?.name || "Teacher"}
                    </strong>

                    <span className="review-stars">
                      {"★".repeat(review.rating)}
                      {"☆".repeat(5 - review.rating)}
                    </span>
                  </div>

                  <p>{review.comment || "No written feedback."}</p>

                  <span className="review-session-name">
                    {review.session?.title || "Learning Session"}
                  </span>
                </article>
              ))}
            </div>
          )}
        </section>
      </main>
    </div>
  );
}

export default Reviews;
