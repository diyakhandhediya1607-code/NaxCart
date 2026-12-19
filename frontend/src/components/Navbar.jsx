import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  FaShoppingBag,
  FaUser,
  FaSearch,
  FaHeart,
} from 'react-icons/fa'

function Navbar() {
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
    window.location.href = window.location.pathname === '/shop' ? '/shop' : '/'
  }

  const removeAccount = (accountId) => {
    const updatedAccounts = accounts.filter((account) => account.id !== accountId)
    localStorage.setItem('naxcartAccounts', JSON.stringify(updatedAccounts))
    setAccounts(updatedAccounts)
  }

  const signOut = () => {
    localStorage.removeItem('token')
    localStorage.removeItem('user')
    window.location.href = window.location.pathname === '/shop' ? '/shop' : '/'
  }

  return (
    <>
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
            className="wishlist-btn"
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
                          ×
                        </button>
                      </div>
                    ))
                  ) : (
                    <p style={{ fontSize: '13px', marginBottom: '12px' }}>
                      No saved accounts yet.
                    </p>
                  )}

                  <button
                    type="button"
                    onClick={() => navigate('/my-orders')}
                    style={{
                      width: '100%',
                      padding: '10px',
                      marginTop: '7px',
                      border: '1px solid #e8e5dc',
                      borderRadius: '8px',
                      background: '#fbfaf6',
                      color: '#244b3b',
                      cursor: 'pointer',
                      fontWeight: '600',
                    }}
                  >
                    My Orders
                  </button>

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
    </>
  )
}

export default Navbar
