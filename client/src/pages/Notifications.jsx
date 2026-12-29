
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowLeft,
  Bell,
  CheckCheck,
  LoaderCircle,
  Inbox,
} from "lucide-react";
import API from "../services/api";
import "./Notifications.css";

function Notifications() {
  const [notifications, setNotifications] = useState([]);
  const [unreadCount, setUnreadCount] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [updating, setUpdating] = useState(false);

  const loadNotifications = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await API.get("/notifications");

      setNotifications(response.data.notifications || []);
      setUnreadCount(response.data.unreadCount || 0);
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Unable to load notifications."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadNotifications();
  }, []);

  const handleMarkRead = async (id) => {
    try {
      await API.patch(`/notifications/${id}/read`);

      setNotifications((previous) =>
        previous.map((notification) =>
          notification._id === id
            ? { ...notification, isRead: true }
            : notification
        )
      );

      setUnreadCount((previous) => Math.max(0, previous - 1));
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Unable to update notification."
      );
    }
  };

  const handleMarkAllRead = async () => {
    try {
      setUpdating(true);
      setError("");

      await API.patch("/notifications/read-all");

      setNotifications((previous) =>
        previous.map((notification) => ({
          ...notification,
          isRead: true,
        }))
      );

      setUnreadCount(0);
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Unable to mark notifications as read."
      );
    } finally {
      setUpdating(false);
    }
  };

  const formatDate = (date) => {
    return new Date(date).toLocaleString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
      hour: "numeric",
      minute: "2-digit",
    });
  };

  return (
    <div className="notifications-page">
      <header className="notifications-header">
        <Link to="/dashboard" className="notifications-back">
          <ArrowLeft size={18} />
          Dashboard
        </Link>

        <div className="notifications-brand">
          <Bell size={21} />
          SkillCircle
        </div>
      </header>

      <main className="notifications-main">
        <div className="notifications-heading">
          <span className="notifications-eyebrow">
            STAY UPDATED
          </span>

          <h1>Notifications</h1>

          <p>
            Keep track of your sessions, reviews, and learning
            activities.
          </p>
        </div>

        <section className="notifications-container">
          <div className="notifications-toolbar">
            <div>
              <h2>All Notifications</h2>
              <span>
                {unreadCount} unread
              </span>
            </div>

            <button
              className="mark-all-button"
              onClick={handleMarkAllRead}
              disabled={unreadCount === 0 || updating}
            >
              {updating ? (
                <LoaderCircle size={16} />
              ) : (
                <CheckCheck size={16} />
              )}
              Mark all as read
            </button>
          </div>

          {error && (
            <div className="notifications-error">
              {error}
              <button onClick={loadNotifications}>
                Try again
              </button>
            </div>
          )}

          {loading ? (
            <div className="notifications-empty">
              <LoaderCircle size={28} />
              <p>Loading notifications...</p>
            </div>
          ) : notifications.length === 0 ? (
            <div className="notifications-empty">
              <Inbox size={42} />
              <h3>You're all caught up!</h3>
              <p>
                New session and review updates will appear here.
              </p>
            </div>
          ) : (
            <div className="notifications-list">
              {notifications.map((notification) => (
                <article
                  key={notification._id}
                  className={`notification-card ${
                    notification.isRead ? "read" : "unread"
                  }`}
                >
                  <div className="notification-icon">
                    <Bell size={20} />
                  </div>

                  <div className="notification-content">
                    <p>{notification.message}</p>

                    <span className="notification-date">
                      {formatDate(notification.createdAt)}
                    </span>
                  </div>

                  {!notification.isRead && (
                    <button
                      className="mark-read-button"
                      onClick={() =>
                        handleMarkRead(notification._id)
                      }
                    >
                      Mark read
                    </button>
                  )}
                </article>
              ))}
            </div>
          )}
        </section>
      </main>
    </div>
  );
}

export default Notifications;
