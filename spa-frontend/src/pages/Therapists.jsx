
import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Flower2, Clock, Star } from "lucide-react";
import "../styles/Therapists.css";

const therapists = [
  {
    name: "Neha Sharma",
    role: "Massage Therapist",
    experience: "5 Years Experience",
    description: "Specializes in relaxing massages and stress relief therapies.",
    image: "/images/therapist-neha.png",
  },
  {
    name: "Priya Sharma",
    role: "Wellness Specialist",
    experience: "4 Years Experience",
    description: "Dedicated to providing personalized wellness experiences.",
    image: "/images/therapist-priya.png",
  },
  {
    name: "Riya Patel",
    role: "Beauty Therapist",
    experience: "3 Years Experience",
    description: "Expert in facial treatments and skin care therapies.",
    image: "/images/therapist-riya.png",
  },
];

function Therapists() {
  return (
    <div className="therapists-page">

      {/* PAGE BANNER */}
      <section className="therapists-banner">
        <p>MEET OUR EXPERTS</p>
        <h1>Our Professional Therapists</h1>
        <p>
          Experience exceptional care from our wellness professionals.
        </p>
      </section>

      {/* THERAPISTS SECTION */}
      <section className="therapists-list-section">
        <div className="therapists-section-heading">
          <span>OUR WELLNESS TEAM</span>
          <h2>Meet Our Therapists</h2>
          <p>
            Our experienced professionals are here to make your wellness
            journey special.
          </p>
        </div>

        <div className="therapists-cards">
          {therapists.map((therapist, index) => (
            <div className="therapist-profile-card" key={index}>
              <div className="therapist-profile-image">
                <img
                  src={therapist.image}
                  alt={therapist.name}
                  onError={(e) => {
                    e.currentTarget.style.display = "none";
                  }}
                />
              </div>

              <div className="therapist-profile-info">
                <div className="therapist-rating">
                  <Star size={16} fill="currentColor" />
                  <span>Professional Therapist</span>
                </div>

                <h3>{therapist.name}</h3>
                <p className="therapist-role">{therapist.role}</p>
                <p className="therapist-description">
                  {therapist.description}
                </p>

                <div className="therapist-experience">
                  <Clock size={17} />
                  {therapist.experience}
                </div>

                <Link
                  to="/booking"
                  state={{ therapist: therapist.name }}
                  className="therapist-book-btn"
                >
                  Book Appointment <ArrowRight size={17} />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* BOOKING MESSAGE */}
      <section className="therapists-cta">
        <h2>Your Wellness Journey Starts Here</h2>
        <p>Choose your preferred therapist and book your experience today.</p>
        <Link to="/booking">Book Your Appointment</Link>
      </section>

      {/* FOOTER */}
      <footer className="therapists-footer">
        <h2>LOTUS SPA</h2>
        <p>Relax · Rejuvenate · Rebalance</p>
        <p>© 2026 Lotus Spa. All Rights Reserved.</p>
      </footer>

    </div>
  );
}

export default Therapists;
