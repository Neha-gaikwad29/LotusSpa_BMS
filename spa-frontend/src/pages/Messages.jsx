
import React, { useEffect, useState } from "react";
import "../styles/Messages.css";

function Messages() {
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch("/api/contact-messages")
      .then((response) => {
        if (!response.ok) {
          throw new Error("Unable to load messages.");
        }
        return response.json();
      })
      .then((data) => {
        setMessages(data);
        setLoading(false);
      })
      .catch(() => {
        setError("Unable to load messages. Please try again later.");
        setLoading(false);
      });
  }, []);

  return (
    <div className="messages-page">
      <div className="messages-header">
        <h1>Customer Messages</h1>
        <p>Read messages and experiences shared by our visitors.</p>
      </div>

      <div className="messages-container">
        {loading && <p className="messages-status">Loading messages...</p>}

        {error && <p className="messages-error">{error}</p>}

        {!loading && !error && messages.length === 0 && (
          <p className="messages-status">No messages available yet.</p>
        )}

        {!loading && !error && messages.length > 0 && (
          <div className="messages-grid">
            {messages.map((item) => (
              <div className="message-card" key={item.id}>
                <h3>{item.subject}</h3>

                <p className="message-text">{item.message}</p>

                <div className="message-footer">
                  <span>— {item.name}</span>
                  <small>
                    {item.createdAt
                      ? new Date(item.createdAt).toLocaleDateString()
                      : ""}
                  </small>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default Messages;
