
import React from 'react'
import { Link } from 'react-router-dom'
import Navbar from '../components/Navbar'
import './About.css'

function About() {
  return (
    <div className="about-page">
      <Navbar />

      <section className="about-hero">
        <span className="about-eyebrow">OUR STORY</span>
        <h1>About NaxCart</h1>
        <p>
          Thoughtful shopping. Everyday essentials.
          A better online experience.
        </p>
      </section>

      <section className="about-content">
        <div className="about-copy">
          <span className="about-eyebrow">WHO WE ARE</span>

          <h2>
            Shopping made simple, reliable and enjoyable.
          </h2>

          <p>
            NaxCart is an online shopping platform created
            to make discovering and buying everyday products easy.
            From electronics to fashion and lifestyle essentials,
            our goal is to bring a convenient shopping experience
            together in one place.
          </p>

          <p>
            We believe online shopping should feel simple,
            clear and comfortable. That is why NaxCart focuses
            on easy navigation, useful product information
            and a smooth shopping journey.
          </p>

          <Link to="/shop" className="about-button">
            Explore Products
          </Link>
        </div>

        <div className="about-visual">
          <div className="about-visual-inner">
            <span>naxcart.</span>
            <p>Find what you love.</p>
            <small>SHOP • DISCOVER • ENJOY</small>
          </div>
        </div>
      </section>

      <section className="about-values">
        <div>
          <span>01</span>
          <h3>Customer First</h3>
          <p>
            We aim to make every step of shopping
            easy and convenient.
          </p>
        </div>

        <div>
          <span>02</span>
          <h3>Simple Experience</h3>
          <p>
            Clear product details and smooth navigation,
            all in one place.
          </p>
        </div>

        <div>
          <span>03</span>
          <h3>Everyday Choice</h3>
          <p>
            A growing collection across categories
            for your daily needs.
          </p>
        </div>
      </section>

      <section className="about-cta">
        <h2>Ready to discover something you love?</h2>

        <Link to="/shop" className="about-button">
          Start Shopping
        </Link>
      </section>

      <footer className="about-footer">
        © {new Date().getFullYear()} NaxCart. All rights reserved.
      </footer>
    </div>
  )
}

export default About
