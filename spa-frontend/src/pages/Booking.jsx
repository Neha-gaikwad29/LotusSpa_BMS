
import React, { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { LockKeyhole, X } from "lucide-react";
import "../styles/Booking.css";

function Booking() {
  const navigate = useNavigate();
  const location = useLocation();

  const savedDraft = JSON.parse(
    sessionStorage.getItem("bookingDraft") || "{}"
  );

  const [customerName, setCustomerName] = useState(savedDraft.customerName || "");
  const [treatment, setTreatment] = useState(location.state?.treatment || savedDraft.treatment || "");
  const [therapist, setTherapist] = useState(location.state?.therapist || savedDraft.therapist || "");
  const [date, setDate] = useState(location.state?.date || savedDraft.date || "");
  const [time, setTime] = useState(location.state?.time || savedDraft.time || "");
  const [showLoginPopup, setShowLoginPopup] = useState(false);

  const handleBookNow = async () => {
    const loggedInUser = localStorage.getItem("loggedInUser");

    if (!loggedInUser) {
      sessionStorage.setItem(
        "bookingDraft",
        JSON.stringify({ customerName, treatment, therapist, date, time })
      );
      setShowLoginPopup(true);
      return;
    }

    if (!customerName || !treatment || !therapist || !date || !time) {
      alert("Please fill in all booking details.");
      return;
    }

    try {
      const response = await fetch("/api/appointments", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({
          customerName,
          treatmentName: treatment,
          therapistName: therapist,
          appointmentDate: date,
          appointmentTime: time
        })
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Unable to book appointment.");
      }

      sessionStorage.removeItem("bookingDraft");
      alert("Appointment booked successfully!");
      navigate("/my-bookings");

    } catch (error) {
      console.error("Booking error:", error);
      alert(error.message || "Booking failed.");
    }
  };

  return (
    <div className="booking-page">

      <header className="booking-header">
        <h1>LOTUS SPA</h1>
        <p>Your Wellness Journey Starts Here</p>
        <Link to="/">Back to Home</Link>
      </header>

      <main className="booking-container">

        <p className="booking-subtitle">BOOK YOUR EXPERIENCE</p>
        <h2>Make an Appointment</h2>
        <p className="booking-description">
          Choose your preferred treatment, therapist, date and time.
        </p>

        <div className="booking-form">

          <label>Customer Name</label>
          <input
            type="text"
            placeholder="Enter your full name"
            value={customerName}
            onChange={(e) => setCustomerName(e.target.value)}
          />

          <label>Treatment</label>
          <select value={treatment} onChange={(e) => setTreatment(e.target.value)}>
            <option value="">Select Treatment</option>
            <option value="Relaxing Massage">Relaxing Massage</option>
            <option value="Luxury Facial">Luxury Facial</option>
            <option value="Body Scrub">Body Scrub</option>
            <option value="Aromatherapy">Aromatherapy</option>
          </select>

          <label>Therapist</label>
          <select value={therapist} onChange={(e) => setTherapist(e.target.value)}>
            <option value="">Select Therapist</option>
            <option value="Neha Sharma">Neha Sharma</option>
            <option value="Priya Sharma">Priya Sharma</option>
            <option value="Riya Patel">Riya Patel</option>
          </select>

          <label>Date</label>
          <input
            type="date"
            min={new Date().toISOString().split("T")[0]}
            value={date}
            onChange={(e) => setDate(e.target.value)}
          />

          <label>Time</label>
          <input
            type="time"
            value={time}
            onChange={(e) => setTime(e.target.value)}
          />

          <button type="button" onClick={handleBookNow}>
            Book Now
          </button>

        </div>
      </main>

      {showLoginPopup && (
        <div
          className="booking-popup-overlay"
          onClick={() => setShowLoginPopup(false)}
        >
          <div
            className="booking-login-popup"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className="booking-popup-close"
              onClick={() => setShowLoginPopup(false)}
            >
              <X size={22} />
            </button>

            <div className="booking-popup-icon">
              <LockKeyhole size={35} />
            </div>

            <h2>Login Required</h2>

            <p>
              Please log in or create an account before booking
              your spa appointment.
            </p>

            <button
              type="button"
              className="booking-popup-login"
              onClick={() => navigate("/login", { state: { from: "/booking" } })}
            >
              Login
            </button>

            <button
              type="button"
              className="booking-popup-register"
              onClick={() => navigate("/register")}
            >
              Create Account
            </button>

            <button
              type="button"
              className="booking-popup-cancel"
              onClick={() => setShowLoginPopup(false)}
            >
              Cancel
            </button>
          </div>
        </div>
      )}

    </div>
  );
}

export default Booking;
