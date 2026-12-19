import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import API_URL from '../services/api'
import './Auth.css'

function AdminLogin() {
  const [formData, setFormData] = useState({ email: '', password: '' })
  const [showPassword, setShowPassword] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const navigate = useNavigate()

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    try {
      const response = await fetch(`${API_URL}/users/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || 'Login failed')
      }

      if (data.user?.role !== 'admin') {
        throw new Error('Access denied. Only administrators can sign in here.')
      }

      const savedAccounts = JSON.parse(localStorage.getItem('naxcartAccounts') || '[]')
      const accountId = String(data.user.id || data.user._id || data.user.email)
      const updatedAccounts = savedAccounts.filter(account => account.id !== accountId)

      updatedAccounts.push({
        id: accountId,
        name: data.user.name,
        email: data.user.email,
        role: data.user.role,
        token: data.token,
        user: data.user,
      })

      localStorage.setItem('naxcartAccounts', JSON.stringify(updatedAccounts))
      localStorage.setItem('token', data.token)
      localStorage.setItem('user', JSON.stringify(data.user))

      navigate('/admin')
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
            <span className="auth-eyebrow">ADMINISTRATION</span>
            <h2>Manage your store with confidence.</h2>
            <p>Secure access for authorised NaxCart administrators only.</p>
          </div>
          <div className="auth-visual-footer">NaxCart Admin Portal</div>
        </div>

        <div className="auth-form-panel">
          <form className="auth-form" onSubmit={handleSubmit}>
            <span className="auth-eyebrow">ADMIN PORTAL</span>
            <h1>Admin Sign In</h1>
            <p className="auth-subtitle">Sign in using your administrator credentials.</p>

            {error && <div className="auth-error">{error}</div>}

            <div className="auth-field">
              <label htmlFor="admin-email">Admin Email</label>
              <input
                id="admin-email"
                type="email"
                name="email"
                placeholder="Enter admin email"
                value={formData.email}
                onChange={handleChange}
                autoComplete="username"
                required
              />
            </div>

            <div className="auth-field">
              <label htmlFor="admin-password">Password</label>
              <div className="auth-password-wrap">
                <input
                  id="admin-password"
                  type={showPassword ? 'text' : 'password'}
                  name="password"
                  placeholder="Enter admin password"
                  value={formData.password}
                  onChange={handleChange}
                  autoComplete="current-password"
                  required
                />
                <button type="button" className="auth-eye" onClick={() => setShowPassword(!showPassword)}>
                  {showPassword ? 'Hide' : 'Show'}
                </button>
              </div>
            </div>

            <button className="auth-submit" type="submit" disabled={loading}>
              {loading ? 'Verifying...' : 'Sign In to Admin Panel'}
            </button>

            <p className="auth-switch">
              Customer? <Link to="/login">Go to Customer Login</Link>
            </p>
            <div className="auth-bottom-note">Restricted administrator access.</div>
          </form>
        </div>
      </div>
    </div>
  )
}

export default AdminLogin
