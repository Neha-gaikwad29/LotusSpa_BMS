import React, { useEffect, useState } from "react";
import "../styles/AdminDashboard.css";

function AdminDashboard() {
  const [messages, setMessages] = useState([]);
  const [expandedMessages, setExpandedMessages] = useState([]);
  const [showAll, setShowAll] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch("/api/contact-messages", {
      credentials: "include"
    })
      .then(async (response) => {
        if (response.status === 403) {
          throw new Error("Admin access required. Please log in as Admin.");
        }

        if (!response.ok) {
          throw new Error("Unable to load contact messages.");
        }

        return response.json();
      })
      .then((data) => {
        setMessages(data);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  const toggleMessage = (id) => {
    setExpandedMessages((previous) =>
      previous.includes(id)
        ? previous.filter((item) => item !== id)
        : [...previous, id]
    );
  };

  const displayedMessages = showAll
    ? messages
    : messages.slice(0, 5);

  return (
    <div className="admin-dashboard">

      <div className="admin-header">
        <p>LOTUS SPA ADMINISTRATION</p>
        <h1>Contact Messages</h1>
        <span>Manage messages received from your customers.</span>
      </div>

      <div className="admin-message-summary">
        <h3>Total Messages</h3>
        <h2>{messages.length}</h2>
      </div>

      <div className="admin-messages-section">
        <h2>Customer Messages</h2>

        {loading && <p>Loading messages...</p>}

        {error && <p className="admin-error">{error}</p>}

        {!loading && !error && messages.length === 0 && (
          <p>No contact messages received yet.</p>
        )}

        {displayedMessages.map((item) => {
          const expanded = expandedMessages.includes(item.id);

          return (
            <div className="admin-message-card" key={item.id}>

              <div className="admin-message-top">
                <h3>{item.name}</h3>
                <span>
                  {item.createdAt
                    ? new Date(item.createdAt).toLocaleString()
                    : ""}
                </span>
              </div>

              <p><strong>Email:</strong> {item.email}</p>
              <p><strong>Subject:</strong> {item.subject}</p>

              <p className="admin-message-text">
                <strong>Message:</strong>{" "}
                {expanded || item.message.length <= 140
                  ? item.message
                  : item.message.substring(0, 140) + "..."}
              </p>

              {item.message.length > 140 && (
                <button
                  className="admin-see-more"
                  onClick={() => toggleMessage(item.id)}
                >
                  {expanded ? "See Less" : "See More"}
                </button>
              )}

            </div>
          );
        })}

        {!loading && !error && messages.length > 5 && (
          <button
            className="admin-view-all"
            onClick={() => setShowAll(!showAll)}
          >
            {showAll ? "Show Less" : "View All Messages"}
          </button>
        )}

      </div>

    </div>
  );
}

export default AdminDashboard;