
import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import API_URL from '../services/api'
import './Auth.css'

function Login() {
  const [formData, setFormData] = useState({
    email: '',
    password: '',
  })
  const [showPassword, setShowPassword] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const navigate = useNavigate()

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    try {
      const response = await fetch(`${API_URL}/users/login`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || 'Login failed')
      }

      if (data.user?.role === 'admin') {
        throw new Error('Please use the separate Admin Login page.')
      }

      const savedAccounts = JSON.parse(
        localStorage.getItem('naxcartAccounts') || '[]'
      )

      const accountId = String(
        data.user.id || data.user._id || data.user.email
      )

      const updatedAccounts = savedAccounts.filter(
        (account) => account.id !== accountId
      )

      updatedAccounts.push({
        id: accountId,
        name: data.user.name,
        email: data.user.email,
        role: data.user.role,
        token: data.token,
        user: data.user,
      })

      localStorage.setItem(
        'naxcartAccounts',
        JSON.stringify(updatedAccounts)
      )

      localStorage.setItem('token', data.token)
      localStorage.setItem('user', JSON.stringify(data.user))

      alert('Login successful!')
      navigate('/')
      window.location.reload()
    } catch (err) {
      setError(err.message || 'Something went wrong')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="auth-page">
      <div className="auth-card">
        <div className="auth-visual">
          <div className="auth-brand">naxcart<span>.</span></div>

          <div className="auth-visual-content">
            <span className="auth-eyebrow">WELCOME BACK</span>
            <h2>Good things are waiting for you.</h2>
            <p>
              Discover your favourites and enjoy a seamless shopping experience.
            </p>
            <div className="auth-decoration">
              <span>&#10022;</span>
              <span>&#10023;</span>
              <span>&#10022;</span>
            </div>
          </div>

          <div className="auth-visual-footer">
            A little something for every day.
          </div>
        </div>

        <div className="auth-form-panel">
          <form className="auth-form" onSubmit={handleSubmit}>
            <span className="auth-eyebrow">YOUR ACCOUNT</span>
            <h1>Welcome back</h1>
            <p className="auth-subtitle">
              Please enter your details to sign in.
            </p>

            {error && <div className="auth-error">{error}</div>}

            <div className="auth-field">
              <label htmlFor="login-email">Email Address</label>
              <input
                id="login-email"
                type="email"
                name="email"
                placeholder="you@example.com"
                value={formData.email}
                onChange={handleChange}
                autoComplete="email"
                required
              />
            </div>

            <div className="auth-field">
              <label htmlFor="login-password">Password</label>
              <div className="auth-password-wrap">
                <input
                  id="login-password"
                  type={showPassword ? 'text' : 'password'}
                  name="password"
                  placeholder="Enter your password"
                  value={formData.password}
                  onChange={handleChange}
                  autoComplete="current-password"
                  required
                />
                <button
                  type="button"
                  className="auth-eye"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? 'Hide' : 'Show'}
                </button>
              </div>
            </div>

            <button className="auth-submit" type="submit" disabled={loading}>
              {loading ? 'Logging in...' : 'Sign In'}
              {!loading && <span>&#8594;</span>}
            </button>

            <p className="auth-switch">
              Don't have an account? <Link to="/signup">Create Account</Link>
            </p>

            <p className="auth-switch">Administrator? <Link to="/admin-login">Admin Login</Link></p>
            <div className="auth-bottom-note">
              Secure shopping starts here.
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}

export default Login



