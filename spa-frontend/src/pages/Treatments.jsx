
import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Flower2, Clock, Heart } from "lucide-react";
import "../styles/Treatments.css";

const treatments = [
  {
    name: "Relaxing Massage",
    description:
      "Relax your body and release tension with our soothing full-body massage experience.",
    price: "₹1,999",
    duration: "60 Minutes",
    image: "/images/treatment-massage.jpg",
  },
  {
    name: "Luxury Facial",
    description:
      "Refresh and nourish your skin with our luxurious facial treatment.",
    price: "₹1,799",
    duration: "45 Minutes",
    image: "/images/treatment-facial.jpg",
  },
  {
    name: "Aromatherapy",
    description:
      "Enjoy a peaceful wellness experience using relaxing essential oils.",
    price: "₹1,499",
    duration: "50 Minutes",
    image: "/images/treatment-aromatherapy.jpg",
  },
  {
    name: "Body Scrub",
    description:
      "Exfoliate and refresh your skin with our rejuvenating body scrub.",
    price: "₹1,299",
    duration: "40 Minutes",
    image: "/images/treatment-body-scrub.jpg",
  },
];

function Treatments() {
  return (
    <div className="treatments-page">

      {/* PAGE BANNER */}
      <section className="treatments-banner">
        <p>LOTUS SPA & WELLNESS</p>
        <h1>Our Treatments</h1>
        <span>
          Discover relaxing experiences designed to refresh your body and mind.
        </span>

        <div className="breadcrumb">
          <Link to="/">Home</Link>
          <span>/</span>
          <span>Treatments</span>
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="treatments-intro">
        <p>OUR SERVICES</p>
        <h2>Relax, Refresh & Rejuvenate</h2>
        <span>
          Explore our carefully selected wellness treatments and find the
          perfect experience for you.
        </span>
      </section>

      {/* TREATMENT CARDS */}
      <section className="all-treatments">
        <div className="all-treatments-grid">
          {treatments.map((item, index) => (
            <div className="all-treatment-card" key={index}>
              <div className="all-treatment-image">
                <img src={item.image} alt={item.name} />
                <span className="treatment-icon">
                  <Flower2 size={20} />
                </span>
              </div>

              <div className="all-treatment-info">
                <h3>{item.name}</h3>
                <p>{item.description}</p>

                <div className="treatment-duration">
                  <Clock size={16} />
                  <span>{item.duration}</span>
                </div>

                <div className="all-treatment-bottom">
                  <div>
                    <small>Starting From</small>
                    <h4>{item.price}</h4>
                  </div>

                  <Link
                    to="/booking"
                    state={{ treatment: item.name }}
                    className="all-treatment-book"
                  >
                    Book Now <ArrowRight size={16} />
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* WELLNESS MESSAGE */}
      <section className="treatments-message">
        <Heart size={35} />
        <h2>Your Wellness Matters</h2>
        <p>
          Take a break from your busy schedule and give yourself the relaxation
          you deserve.
        </p>
        <Link to="/booking">
          Book Your Experience <ArrowRight size={17} />
        </Link>
      </section>

      {/* FOOTER */}
      <footer className="treatments-footer">
        <div className="treatments-footer-content">
          <div>
            <img
              src="/images/spa lotus logo footer.jpg"
              alt="Lotus Spa Logo"
            />
            <h3>Spa & Wellness</h3>
            <p>Relax · Rejuvenate · Rebalance</p>
          </div>

          <div>
            <h3>Quick Links</h3>
            <Link to="/">Home</Link>
            <Link to="/treatments">Treatments</Link>
            <Link to="/therapists">Therapists</Link>
            <Link to="/about">About Us</Link>
            <Link to="/contact">Contact Us</Link>
          </div>

          <div>
            <h3>Contact Us</h3>
            <p>Pune, Maharashtra</p>
            <p>+91 98765 43210</p>
            <p>info@lotusspa.com</p>
          </div>
        </div>

        <div className="treatments-footer-bottom">
          © 2026 Spa & Wellness. All Rights Reserved.
        </div>
      </footer>

    </div>
  );
}

export default Treatments;
