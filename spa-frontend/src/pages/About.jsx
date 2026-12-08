
import React from "react";
import { Link } from "react-router-dom";
import {
  Flower2,
  Heart,
  Sparkles,
  Leaf,
  ArrowRight
} from "lucide-react";

import "../styles/About.css";

function About() {
  return (
    <div className="about-page">

      {/* HERO SECTION */}
      <section className="about-hero">
        <p>WELCOME TO LOTUS SPA</p>
        <h1>Discover the Art of Relaxation</h1>
        <p>
          A beautiful journey towards peace, balance and inner harmony.
        </p>
      </section>

      {/* OUR STORY */}
      <section className="about-intro">
        <p className="about-label">OUR STORY</p>
        <h2>More Than a Spa, A Feeling of Peace</h2>
        <p>
          At Lotus Spa, we believe that taking time for yourself
          is one of life's most beautiful gifts. Our vision is to
          create a peaceful space where you can slow down,
          reconnect with yourself and enjoy moments of pure relaxation.
        </p>
      </section>

      {/* OUR PLACE TO BLOOM */}
      <section className="about-feature">
        <div className="about-feature-image">
          <img
            src="/images/about-spa.jpg"
            alt="Lotus Spa peaceful interior"
          />
        </div>

        <div className="about-feature-content">
          <p className="about-label">A MOMENT JUST FOR YOU</p>
          <h2>Our Place to Bloom</h2>
          <p>
            Peaceful escape where every moment is an invitation
            to relax, recharge and reconnect.
          </p>
          <Link to="/booking" className="about-link">
            Begin Your Journey <ArrowRight size={18} />
          </Link>
        </div>
      </section>

      {/* LOTUS PHILOSOPHY */}
      <section className="lotus-philosophy">
        <div className="lotus-content">
          <p className="about-label">OUR INSPIRATION</p>
          <h2>The Lotus Philosophy</h2>
          <p>
            Like the lotus, find your strength, embrace new beginnings
            and bloom beautifully in your own time.
          </p>
          <p>
            The lotus reminds us that beauty and strength can grow
            even through difficult moments. It represents renewal,
            hope and the courage to become your best self.
          </p>
        </div>

        <div className="lotus-image">
          <img
            src="/images/lotus-philosophy.jpg"
            alt="Royal violet lotus flower"
          />
        </div>
      </section>

      {/* WELLNESS VALUES */}
      <section className="about-values">
        <p className="about-label">WHAT WE BELIEVE</p>
        <h2>Our Wellness Values</h2>

        <div className="about-values-grid">
          <div className="about-value-card">
            <Heart size={38} />
            <h3>Self Love</h3>
            <p>
              Make yourself a priority and give your mind
              and body the care they deserve.
            </p>
          </div>

          <div className="about-value-card">
            <Leaf size={38} />
            <h3>Natural Harmony</h3>
            <p>
              Find balance, embrace simplicity and reconnect
              with the beauty of nature.
            </p>
          </div>

          <div className="about-value-card">
            <Sparkles size={38} />
            <h3>Inner Renewal</h3>
            <p>
              Welcome every new day with fresh energy,
              positivity and confidence.
            </p>
          </div>
        </div>
      </section>

      {/* CLOSING SECTION */}
      <section className="about-closing">
        <Flower2 size={45} />
        <h2>Bloom at Your Own Pace</h2>
        <p>
          You deserve a moment that belongs entirely to you.
          Let every visit be a beautiful beginning.
        </p>
        <Link to="/booking">Experience Lotus Spa</Link>
      </section>

      {/* FOOTER */}
      <footer className="about-footer">
        <h2>LOTUS SPA</h2>
        <p>Relax · Rejuvenate · Rebalance</p>
        <p>© 2026 Lotus Spa. All Rights Reserved.</p>
      </footer>

    </div>
  );
}

export default About;
