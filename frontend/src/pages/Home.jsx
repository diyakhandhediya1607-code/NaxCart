
import React from 'react'
import './App.css'
import { FaArrowRight } from 'react-icons/fa'
import ProductSection from './components/ProductSection'
import WhyChooseUs from './components/WhyChooseUs'
import Navbar from './components/Navbar'

function App() {
  return (
    <div className="app">

      <Navbar />

      <main>
        <section className="hero">
          <div className="hero-content">
            <span className="hero-label">
              THE NEW SEASON COLLECTION
            </span>

            <h1>
              A little more style.
              <br />
              <span>A lot more you.</span>
            </h1>

            <p>
              Discover products you'll love.
              Beautiful finds, everyday essentials
              and everything in between.
            </p>

            <a href="/shop" className="shop-btn">
              Explore Collection <FaArrowRight />
            </a>

            <div className="hero-note">
              CURATED FOR YOUR EVERYDAY LIFESTYLE
            </div>
          </div>

          <div className="hero-image">
            <img
              src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=1200&auto=format&fit=crop&q=85"
              alt="NaxCart lifestyle collection"
            />

            <div className="image-tag">
              <span>YOUR STYLE</span>
              <strong>Starts Here.</strong>
            </div>
          </div>
        </section>

        <section className="category-section">
          <div className="section-top">
            <div>
              <span className="section-label">FIND YOUR FAVOURITE</span>
              <h2>Explore Categories</h2>
            </div>

            <a href="/shop" className="view-all">
              View All <FaArrowRight />
            </a>
          </div>

          <div className="category-grid">

            <a href="/shop" className="category-card category-one">
              <img
                src="https://images.unsplash.com/photo-1539341029274-a659646db47c?w=900&auto=format&fit=crop&q=85"
                alt="Electronics"
              />

              <div className="category-content">
                <span>01 / TECH</span>
                <h3>Electronics</h3>
                <FaArrowRight />
              </div>
            </a>

            <a href="/shop" className="category-card category-two">
              <img
                src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=900&auto=format&fit=crop&q=85"
                alt="Fashion"
              />

              <div className="category-content">
                <span>02 / STYLE</span>
                <h3>Fashion</h3>
                <FaArrowRight />
              </div>
            </a>

            <a href="/shop" className="category-card category-three">
              <img
                src="https://prettythingsunderneathllc.myshopify.com/cdn/shop/collections/IMG-0215.png?v=1759174111&width=1500"
                alt="Accessories"
              />

              <div className="category-content">
                <span>03 / DAILY</span>
                <h3>Accessories</h3>
                <FaArrowRight />
              </div>
            </a>

            <a href="/shop" className="category-card category-four">
              <img
                src="https://feelhaus.co/images/modern-living-room-interior-design.webp"
                alt="Lifestyle"
              />

              <div className="category-content">
                <span>04 / LIVING</span>
                <h3>Lifestyle</h3>
                <FaArrowRight />
              </div>
            </a>

          </div>
        </section>

        <ProductSection />
        <WhyChooseUs />
      </main>

      <footer className="footer">
        <h2>naxcart.</h2>
        <p>Good finds. Great everyday living.</p>
        <span>© 2026 NaxCart. All rights reserved.</span>
      </footer>

    </div>
  )
}

export default App
