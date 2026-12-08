
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import {
  Flower2,
  Users,
  ArrowRight,
  ShieldCheck,
  Headset,
  Star,
  MapPin,
  Phone,
  ChevronUp,
  Globe,
  Camera,
  Play,
  Mail,
} from "lucide-react";

import "../styles/Home.css";

const treatments = [
  {
    name: "Relaxing Massage",
    description: "Relax your body with a soothing full-body massage.",
    price: "₹1,999",
    image: "/images/treatment-massage.jpg",
  },
  {
    name: "Luxury Facial",
    description: "Refresh your skin with our nourishing facial treatment.",
    price: "₹1,799",
    image: "/images/treatment-facial.jpg",
  },
  {
    name: "Aromatherapy",
    description: "Enjoy a calming experience with essential oils.",
    price: "₹1,499",
    image: "/images/treatment-aromatherapy.jpg",
  },
  {
    name: "Body Scrub",
    description: "Refresh and exfoliate your skin with our body scrub.",
    price: "₹1,299",
    image: "/images/treatment-body-scrub.jpg",
  },
];

const therapists = [
  {
    name: "Neha Sharma",
    role: "Massage Therapist",
    image: "/images/therapist-neha.png",
  },
  {
    name: "Priya Sharma",
    role: "Wellness Specialist",
    image: "/images/therapist-priya.png",
  },
  {
    name: "Riya Patel",
    role: "Beauty Therapist",
    image: "/images/therapist-riya.png",
  },
];

function Home() {
  const navigate = useNavigate();

  const [treatment, setTreatment] = useState("");
  const [therapist, setTherapist] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");

  const handleQuickBooking = (e) => {
    e.preventDefault();

    if (!treatment || !therapist || !date || !time) {
      alert("Please fill in all booking details.");
      return;
    }

    navigate("/booking", {
      state: {
        treatment,
        therapist,
        date,
        time,
      },
    });
  };

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <div className="home-page">

      {/* HERO SECTION */}
      <section className="hero-section">
        <div className="hero-content">
          <p className="hero-subtitle">WELCOME TO LOTUS SPA</p>

          <h1>Relax, Refresh & Rejuvenate</h1>

          <p className="hero-description">
            Experience the perfect balance of luxury, wellness and relaxation.
          </p>

          <Link to="/booking" className="hero-btn">
            Book Your Experience
            <ArrowRight size={18} />
          </Link>
        </div>
      </section>

      {/* FEATURES SECTION */}
      <section className="features-section">

        <div className="feature-card">
          <Flower2 size={35} />
          <h3>Premium Services</h3>
          <p>Experience our luxurious wellness treatments.</p>
        </div>

        <div className="feature-card">
          <ShieldCheck size={35} />
          <h3>Safe & Hygienic</h3>
          <p>Your comfort and safety are our priority.</p>
        </div>

        <div className="feature-card">
          <Headset size={35} />
          <h3>24/7 Support</h3>
          <p>We are always here to assist you.</p>
        </div>

        <div className="feature-card">
          <Star size={35} />
          <h3>Trusted by Thousands</h3>
          <p>Enjoy wellness services trusted by our guests.</p>
        </div>

      </section>

      {/* POPULAR TREATMENTS */}
      <section className="treatments-section">

        <div className="section-heading">
          <p>OUR SERVICES</p>
          <h2>Popular Treatments</h2>
          <span>
            Discover our range of relaxing and rejuvenating treatments.
          </span>
        </div>

        <div className="treatment-grid">

          {treatments.map((item, index) => (
            <div className="treatment-card" key={index}>

              <img src={item.image} alt={item.name} />

              <div className="treatment-info">
                <h3>{item.name}</h3>

                <p>{item.description}</p>

                <div className="treatment-bottom">
                  <span>{item.price}</span>

                  <Link
                    to="/booking"
                    className="treatment-book-btn"
                  >
                    Book Now
                  </Link>
                </div>
              </div>

            </div>
          ))}

        </div>

        <div className="view-all">
          <Link to="/treatments">
            View All Treatments <ArrowRight size={17} />
          </Link>
        </div>

      </section>

      {/* THERAPISTS SECTION */}
      <section className="therapists-section">

        <div className="section-heading">
          <p>MEET OUR EXPERTS</p>

          <h2>Our Professional Therapists</h2>

          <span>
            Experience exceptional care from our wellness professionals.
          </span>
        </div>

        <div className="therapist-grid">

          {therapists.map((person, index) => (
            <div className="therapist-card" key={index}>

              <img src={person.image} alt={person.name} />

              <div className="therapist-info">
                <h3>{person.name}</h3>
                <p>{person.role}</p>
              </div>

            </div>
          ))}

        </div>

        <div className="view-all">
          <Link to="/therapists">
            View All Therapists <ArrowRight size={17} />
          </Link>
        </div>

      </section>

      {/* QUICK BOOKING SECTION */}
      <section className="quick-booking-section">

        <div className="quick-booking-heading">
          <p>BOOK YOUR EXPERIENCE</p>

          <h2>Your Wellness Journey Starts Here...</h2>

          <span>
            Choose your preferred treatment and schedule your appointment.
          </span>
        </div>

        <form
          className="quick-booking-form"
          onSubmit={handleQuickBooking}
        >

          <div className="form-group">
            <label>Treatment</label>

            <select
              value={treatment}
              onChange={(e) => setTreatment(e.target.value)}
              required
            >
              <option value="">Select Treatment</option>
              <option value="Relaxing Massage">Relaxing Massage</option>
              <option value="Luxury Facial">Luxury Facial</option>
              <option value="Aromatherapy">Aromatherapy</option>
              <option value="Body Scrub">Body Scrub</option>
            </select>
          </div>

          <div className="form-group">
            <label>Therapist</label>

            <select
              value={therapist}
              onChange={(e) => setTherapist(e.target.value)}
              required
            >
              <option value="">Select Therapist</option>
              <option value="Neha Sharma">Neha Sharma</option>
              <option value="Priya Sharma">Priya Sharma</option>
              <option value="Riya Patel">Riya Patel</option>
            </select>
          </div>

          <div className="form-group">
            <label>Date</label>

            <input
              type="date"
              min={new Date().toISOString().split("T")[0]}
              value={date}
              onChange={(e) => setDate(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label>Time</label>

            <select
              value={time}
              onChange={(e) => setTime(e.target.value)}
              required
            >
              <option value="">Select Time</option>
              <option value="09:00">09:00 AM</option>
              <option value="10:00">10:00 AM</option>
              <option value="11:00">11:00 AM</option>
              <option value="12:00">12:00 PM</option>
              <option value="13:00">01:00 PM</option>
              <option value="14:00">02:00 PM</option>
              <option value="15:00">03:00 PM</option>
              <option value="16:00">04:00 PM</option>
              <option value="17:00">05:00 PM</option>
            </select>
          </div>

          <button type="submit" className="quick-booking-btn">
            Book Now <ArrowRight size={18} />
          </button>

        </form>

      </section>

      {/* FOOTER */}
      <footer className="footer">

        <div className="footer-container">

          <div className="footer-about">

            <img
              src="/images/spa lotus logo footer.jpg"
              alt="Lotus Spa Logo"
            />

            <h3>Spa & Wellness</h3>

            <p>
              Relax · Rejuvenate · Rebalance
            </p>

            <p>
              Experience the perfect balance of luxury, wellness and relaxation.
            </p>

          </div>

          <div className="footer-links">
            <h3>Quick Links</h3>

            <Link to="/">Home</Link>
            <Link to="/treatments">Treatments</Link>
            <Link to="/therapists">Therapists</Link>
            <Link to="/about">About Us</Link>
            <Link to="/contact">Contact Us</Link>
          </div>

          <div className="footer-contact">
            <h3>Contact Us</h3>

            <p>
              <MapPin size={17} />
              Pune, Maharashtra
            </p>

            <p>
              <Phone size={17} />
              +91 98765 43210
            </p>

            <p>
              <Mail size={17} />
              info@lotusspa.com
            </p>
          </div>

          <div className="footer-social">
            <h3>Follow Us</h3>

            <div className="social-icons">

              <a
                href="https://facebook.com"
                target="_blank"
                rel="noreferrer"
                aria-label="Facebook"
              >
                <Globe />
              </a>

              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
              >
                <Camera />
              </a>

              <a
                href="https://youtube.com"
                target="_blank"
                rel="noreferrer"
                aria-label="YouTube"
              >
                <Play />
              </a>

              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
              >
                <Users />
              </a>

            </div>
          </div>

        </div>

        <div className="footer-bottom">
          <p>
            © 2026 Spa & Wellness. All Rights Reserved.
          </p>
        </div>

      </footer>

      {/* BACK TO TOP BUTTON */}
      <button
        className="back-to-top"
        onClick={scrollToTop}
        aria-label="Back to top"
      >
        <ChevronUp size={22} />
      </button>

    </div>
  );
}

export default Home;
