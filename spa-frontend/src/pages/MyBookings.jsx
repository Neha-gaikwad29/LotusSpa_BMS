
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ClipboardList, ArrowRight } from "lucide-react";
import "../styles/MyBookings.css";

function MyBookings() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchBookings = async () => {
      try {
        const response = await fetch("/api/appointments", {
          method: "GET",
          credentials: "include"
        });

        if (!response.ok) {
          throw new Error("Unable to fetch appointments.");
        }

        const data = await response.json();
        setBookings(data);

      } catch (err) {
        console.error("Error fetching bookings:", err);
        setError("Unable to load appointments. Please check your backend.");
      } finally {
        setLoading(false);
      }
    };

    fetchBookings();
  }, []);

  const formatDate = (date) => {
    if (!date) return "Not available";

    return new Date(`${date}T00:00:00`).toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "long",
      year: "numeric"
    });
  };

  const formatTime = (time) => {
    if (!time) return "Not available";

    return new Date(`1970-01-01T${time}`).toLocaleTimeString("en-IN", {
      hour: "2-digit",
      minute: "2-digit",
      hour12: true
    });
  };

  const getStatusClass = (status) => {
    return status?.toLowerCase() || "pending";
  };

  return (
    <div className="my-bookings-page">

      <section className="my-bookings-banner">
        <p>YOUR WELLNESS JOURNEY</p>
        <h1>My Bookings</h1>
        <p>Your moments of relaxation, beautifully arranged.</p>
      </section>

      <main className="my-bookings-container">

        <div className="my-bookings-heading">
          <h2>My Appointments</h2>
          <p>View all your spa appointments in one place.</p>
        </div>

        {loading ? (
          <div className="no-bookings-card">
            <h2>Loading Appointments...</h2>
            <p>Please wait while we fetch your bookings.</p>
          </div>
        ) : error ? (
          <div className="no-bookings-card">
            <h2>Unable to Load Appointments</h2>
            <p>{error}</p>
          </div>
        ) : bookings.length === 0 ? (
          <div className="no-bookings-card">
            <div className="no-bookings-icon">
              <ClipboardList size={50} />
            </div>

            <h2>No Appointments Yet</h2>

            <p>
              You haven't booked any spa appointments yet.
              Start your wellness journey by choosing a treatment.
            </p>

            <Link to="/booking" className="no-bookings-btn">
              Book Your Appointment <ArrowRight size={18} />
            </Link>
          </div>
        ) : (
          <div className="my-bookings-list">

            {bookings.map((booking) => (
              <div className="my-booking-card" key={booking.id}>

                <div className="booking-card-header">
                  <h3>Appointment</h3>

                  <span className={`booking-status ${getStatusClass(booking.status)}`}>
                    {booking.status || "Pending"}
                  </span>
                </div>

                <div className="booking-details">

                  <p>
                    <strong>Customer:</strong>
                    <span>{booking.customerName}</span>
                  </p>

                  <p>
                    <strong>Treatment:</strong>
                    <span>{booking.treatmentName}</span>
                  </p>

                  <p>
                    <strong>Therapist:</strong>
                    <span>{booking.therapistName}</span>
                  </p>

                  <p>
                    <strong>Date:</strong>
                    <span>{formatDate(booking.appointmentDate)}</span>
                  </p>

                  <p>
                    <strong>Time:</strong>
                    <span>{formatTime(booking.appointmentTime)}</span>
                  </p>

                </div>
              </div>
            ))}

          </div>
        )}

      </main>
    </div>
  );
}

export default MyBookings;
