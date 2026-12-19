
import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import './App.css'
import {
  FaShoppingBag,
  FaUser,
  FaSearch,
  FaArrowRight,
  FaHeart,
} from 'react-icons/fa'
import ProductSection from './components/ProductSection'
import WhyChooseUs from './components/WhyChooseUs'

function App() {
  const navigate = useNavigate()
  const [showAccounts, setShowAccounts] = useState(false)

  const [accounts, setAccounts] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('naxcartAccounts') || '[]')
    } catch {
      return []
    }
  })

  const activeUser = (() => {
    try {
      return JSON.parse(localStorage.getItem('user') || 'null')
    } catch {
      return null
    }
  })()

  const switchAccount = (account) => {
    if (!account.token || !account.user) return

    localStorage.setItem('token', account.token)
    localStorage.setItem('user', JSON.stringify(account.user))

    window.location.href = '/'
  }

  const removeAccount = (accountId) => {
    const updatedAccounts = accounts.filter(
      (account) => account.id !== accountId
    )

    localStorage.setItem(
      'naxcartAccounts',
      JSON.stringify(updatedAccounts)
    )

    setAccounts(updatedAccounts)
  }

  const signOut = () => {
    localStorage.removeItem('token')
    localStorage.removeItem('user')
    window.location.href = '/'
  }

  return (
    <div className="app">

      <div className="top-bar">
        Free Shipping on Orders Above &#8377;999
      </div>

      <header className="header">
        <a href="/" className="logo">naxcart.</a>

        <nav className="navbar">
          <a href="/">Home</a>
          <a href="/shop">Shop</a>
          <a href="/about">About</a>
          <a href="/contact">Contact</a>
        </nav>

        <div className="header-actions">

          <button
            type="button"
            className="icon-btn"
            aria-label="Search"
            onClick={() => navigate('/shop')}
          >
            <FaSearch />
          </button>

          <button
            type="button"
            className="icon-btn"
            aria-label="Shopping Bag"
            onClick={() => navigate('/cart')}
          >
            <FaShoppingBag />
          </button>

          <button
            type="button"
            className="icon-btn"
            aria-label="Wishlist"
            title="Wishlist"
            onClick={() => navigate('/wishlist')}
          >
            <FaHeart />
          </button>
          <div style={{ position: 'relative' }}>
            <button
              type="button"
              className="icon-btn"
              aria-label="Profile"
              onClick={() => setShowAccounts(!showAccounts)}
            >
              <FaUser />
            </button>

            {showAccounts && (
              <>
                <div
                  onClick={() => setShowAccounts(false)}
                  style={{
                    position: 'fixed',
                    inset: 0,
                    zIndex: 998,
                  }}
                />

                <div
                  style={{
                    position: 'absolute',
                    top: '48px',
                    right: 0,
                    width: '280px',
                    padding: '18px',
                    background: '#fff',
                    border: '1px solid #eee9df',
                    borderRadius: '12px',
                    boxShadow: '0 10px 35px rgba(36,75,59,0.16)',
                    zIndex: 999,
                    color: '#244b3b',
                  }}
                >
                  <h3 style={{ marginBottom: '14px', fontSize: '17px' }}>
                    Your Accounts
                  </h3>

                  {activeUser && (
                    <div
                      style={{
                        padding: '11px',
                        marginBottom: '12px',
                        background: '#f1eee5',
                        borderRadius: '8px',
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '4px',
                      }}
                    >
                      <small style={{ color: '#7c857d' }}>
                        Currently signed in
                      </small>
                      <strong>{activeUser.name}</strong>
                      <small>{activeUser.email}</small>
                    </div>
                  )}

                  {accounts.length > 0 ? (
                    accounts.map((account) => (
                      <div
                        key={account.id}
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: '6px',
                          marginBottom: '8px',
                        }}
                      >
                        <button
                          type="button"
                          onClick={() => switchAccount(account)}
                          style={{
                            flex: 1,
                            display: 'flex',
                            flexDirection: 'column',
                            gap: '4px',
                            textAlign: 'left',
                            padding: '10px',
                            border: '1px solid #e8e5dc',
                            borderRadius: '8px',
                            background: '#fbfaf6',
                            color: '#244b3b',
                            cursor: 'pointer',
                          }}
                        >
                          <strong>{account.name || 'NaxCart User'}</strong>
                          <small>{account.email}</small>

                          {activeUser?.email === account.email && (
                            <small style={{ color: '#c9876b' }}>
                              Currently Active
                            </small>
                          )}
                        </button>

                        <button
                          type="button"
                          onClick={() => removeAccount(account.id)}
                          title="Remove saved account"
                          style={{
                            width: '30px',
                            height: '30px',
                            border: 'none',
                            borderRadius: '6px',
                            background: '#f1eee5',
                            color: '#244b3b',
                            cursor: 'pointer',
                            fontSize: '18px',
                          }}
                        >
                          &#215;
                        </button>
                      </div>
                    ))
                  ) : (
                    <p style={{ fontSize: '13px', marginBottom: '12px' }}>
                      No saved accounts yet.
                    </p>
                  )}

                  {activeUser && (
                    <button
                      type="button"
                      onClick={() => {
                        setShowAccounts(false)
                        navigate('/my-orders')
                      }}
                      style={{
                        width: '100%',
                        padding: '11px',
                        marginTop: '7px',
                        border: '1px solid #e8e5dc',
                        borderRadius: '8px',
                        background: '#fbfaf6',
                        color: '#244b3b',
                        cursor: 'pointer',
                        fontWeight: '600',
                        textAlign: 'left',
                      }}
                    >
                      My Orders
                    </button>
                  )}

                  <button
                    type="button"
                    onClick={() => navigate('/login?addAccount=true')}
                    style={{
                      width: '100%',
                      padding: '11px',
                      marginTop: '7px',
                      border: 'none',
                      borderRadius: '8px',
                      background: '#244b3b',
                      color: '#fff',
                      cursor: 'pointer',
                      fontWeight: '600',
                    }}
                  >
                    + Add Another Account
                  </button>

                  {localStorage.getItem('token') ? (
                    <button
                      type="button"
                      onClick={signOut}
                      style={{
                        width: '100%',
                        padding: '10px',
                        marginTop: '8px',
                        border: 'none',
                        borderRadius: '8px',
                        background: '#f1eee5',
                        color: '#244b3b',
                        cursor: 'pointer',
                      }}
                    >
                      Sign Out
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => navigate('/login')}
                      style={{
                        width: '100%',
                        padding: '10px',
                        marginTop: '8px',
                        border: 'none',
                        borderRadius: '8px',
                        background: '#f1eee5',
                        color: '#244b3b',
                        cursor: 'pointer',
                      }}
                    >
                      Login
                    </button>
                  )}
                </div>
              </>
            )}
          </div>
        </div>
      </header>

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
        <span>&#169; 2026 NaxCart. All rights reserved.</span>
      </footer>

    </div>
  )
}

export default App



