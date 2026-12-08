
import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
  Flower2,
  MapPin,
  Phone,
  Mail,
  Clock,
  Send
} from "lucide-react";

import "../styles/Contact.css";

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: ""
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await fetch("/api/contact-messages", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(formData)
      });

      if (!response.ok) {
        throw new Error("Message could not be saved");
      }

      alert("Thank you for contacting Lotus Spa! Your message has been received.");

      setFormData({
        name: "",
        email: "",
        subject: "",
        message: ""
      });

    } catch (error) {
      console.error("Contact form error:", error);
      alert("Unable to send your message. Please check whether the backend is running.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="contact-page">

      <section className="contact-hero">
        <p>WE WOULD LOVE TO HEAR FROM YOU</p>
        <h1>Let's Connect</h1>
        <p>Have a question? We're just a message away.</p>
      </section>

      <section className="contact-intro">
        <p className="contact-label">GET IN TOUCH</p>
        <h2>We're Here to Help</h2>
        <p>
          Whether you need assistance with an appointment,
          have a question about our services or simply want
          to share your thoughts, we'd love to hear from you.
        </p>
      </section>

      <section className="contact-details">

        <div className="contact-info">

          <div className="contact-info-card">
            <MapPin size={30} />
            <h3>Our Location</h3>
            <p>Lotus Spa, Pune, Maharashtra, India</p>
          </div>

          <div className="contact-info-card">
            <Phone size={30} />
            <h3>Call Us</h3>
            <p>+91 98765 43210</p>
          </div>

          <div className="contact-info-card">
            <Mail size={30} />
            <h3>Email Us</h3>
            <p>lotusspa@example.com</p>
          </div>

          <div className="contact-info-card">
            <Clock size={30} />
            <h3>Opening Hours</h3>
            <p>Monday – Sunday</p>
            <p>10:00 AM – 8:00 PM</p>
          </div>

        </div>

        <div className="contact-form-section">
          <p className="contact-label">YOUR VOICE MATTERS</p>
          <h2>Send Us a Message</h2>
          <p className="contact-form-description">
            Fill in the details below and share your query with us.
          </p>

          <form className="contact-form" onSubmit={handleSubmit}>

            <label>Your Name</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Enter your full name"
              required
            />

            <label>Email Address</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Enter your email address"
              required
            />

            <label>Subject</label>
            <input
              type="text"
              name="subject"
              value={formData.subject}
              onChange={handleChange}
              placeholder="What is your message about?"
              required
            />

            <label>Your Message</label>
            <textarea
              rows="5"
              name="message"
              value={formData.message}
              onChange={handleChange}
              placeholder="Write your message here..."
              required
            />

            <button type="submit" disabled={loading}>
              {loading ? "Sending..." : "Send Message"}
              <Send size={17} />
            </button>

          </form>
        </div>

      </section>

      <section className="contact-closing">
        <Flower2 size={42} />
        <h2>Every Message Matters</h2>
        <p>
          Thank you for taking the time to connect with Lotus Spa.
          We look forward to hearing from you.
        </p>
      </section>

      <footer className="contact-footer">
        <h2>LOTUS SPA</h2>
        <p>Relax · Rejuvenate · Rebalance</p>
        <p>© 2026 Lotus Spa. All Rights Reserved.</p>
      </footer>

    </div>
  );
}

export default Contact;
