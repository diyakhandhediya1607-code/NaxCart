import React, { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import API_URL from '../services/api'

function Cart() {
  const [cart, setCart] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const navigate = useNavigate()

  const token = localStorage.getItem('token')

  const getImage = (image) => {
    if (!image) return 'https://placehold.co/200x200?text=Product'
    return image.startsWith('http')
      ? image
      : `http://localhost:5000${image}`
  }

  const fetchCart = async () => {
    if (!token) {
      setLoading(false)
      return
    }

    try {
      const response = await fetch(`${API_URL}/cart`, {
        headers: { Authorization: `Bearer ${token}` },
      })

      const data = await response.json()
      if (!response.ok) throw new Error(data.message || 'Unable to load cart')

      setCart(data.cart?.items || [])
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchCart()
  }, [])

  const updateQuantity = async (productId, quantity) => {
    if (quantity < 1) return

    try {
      const response = await fetch(`${API_URL}/cart/update/${productId}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ quantity }),
      })

      const data = await response.json()
      if (!response.ok) throw new Error(data.message || 'Update failed')

      setCart(data.cart?.items || [])
    } catch (err) {
      alert(err.message)
    }
  }

  const removeItem = async (productId) => {
    try {
      const response = await fetch(`${API_URL}/cart/remove/${productId}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token}` },
      })

      const data = await response.json()
      if (!response.ok) throw new Error(data.message || 'Remove failed')

      await fetchCart()
    } catch (err) {
      alert(err.message)
    }
  }

  const total = cart.reduce(
    (sum, item) => sum + (item.product?.price || 0) * item.quantity,
    0
  )

  if (!token) {
    return (
      <div style={styles.center}>
        <h2>Please login to view your cart</h2>
        <p>Your shopping cart will be waiting for you.</p>
        <button style={styles.button} onClick={() => navigate('/login')}>
          Login / Create Account
        </button>
      </div>
    )
  }

  if (loading) return <div style={styles.center}>Loading your cart...</div>

  return (
    <div style={styles.page}>
      <h1>My Shopping Cart</h1>

      {error && <p style={{ color: 'red' }}>{error}</p>}

      {cart.length === 0 ? (
        <div style={styles.center}>
          <h2>Your cart is empty</h2>
          <p>Discover something you love.</p>
          <Link to="/shop" style={styles.button}>Continue Shopping</Link>
        </div>
      ) : (
        <div style={styles.layout}>
          <div>
            {cart.map((item) => {
              const product = item.product
              if (!product) return null

              return (
                <div key={product._id} style={styles.item}>
                  <img
                    src={getImage(product.thumbnail)}
                    alt={product.title}
                    style={styles.image}
                  />

                  <div style={{ flex: 1 }}>
                    <h3>{product.title}</h3>
                    <p>₹{product.price?.toLocaleString('en-IN')}</p>

                    <div style={styles.quantity}>
                      <button
                        onClick={() => updateQuantity(product._id, item.quantity - 1)}
                        disabled={item.quantity <= 1}
                      >
                        −
                      </button>
                      <span>{item.quantity}</span>
                      <button
                        onClick={() => updateQuantity(product._id, item.quantity + 1)}
                      >
                        +
                      </button>
                    </div>

                    <button
                      style={styles.remove}
                      onClick={() => removeItem(product._id)}
                    >
                      Remove
                    </button>
                  </div>

                  <strong>
                    ₹{(product.price * item.quantity).toLocaleString('en-IN')}
                  </strong>
                </div>
              )
            })}
          </div>

          <div style={styles.summary}>
            <h2>Order Summary</h2>
            <p>Items: {cart.reduce((sum, item) => sum + item.quantity, 0)}</p>
            <h3>Total: ₹{total.toLocaleString('en-IN')}</h3>

            <button
              style={styles.checkoutButton}
              onClick={() => navigate('/checkout')}
            >
              Proceed to Checkout →
            </button>

            <button
              style={styles.continueButton}
              onClick={() => navigate('/shop')}
            >
              Continue Shopping
            </button>
          </div>
        </div>
      )}
    </div>
  )
}

const styles = {
  page: {
    maxWidth: '1150px',
    margin: '40px auto',
    padding: '20px',
    color: '#292929',
  },
  center: {
    textAlign: 'center',
    padding: '100px 20px',
  },
  layout: {
    display: 'grid',
    gridTemplateColumns: '2fr 1fr',
    gap: '30px',
    marginTop: '30px',
  },
  item: {
    display: 'flex',
    alignItems: 'center',
    gap: '20px',
    padding: '20px 0',
    borderBottom: '1px solid #e5e5e5',
  },
  image: {
    width: '110px',
    height: '110px',
    objectFit: 'contain',
    background: '#f7f7f7',
    borderRadius: '8px',
  },
  quantity: {
    display: 'flex',
    alignItems: 'center',
    gap: '15px',
    margin: '12px 0',
  },
  remove: {
    border: 'none',
    background: 'none',
    color: '#a34e42',
    cursor: 'pointer',
    padding: 0,
  },
  summary: {
    background: '#f8f6f2',
    borderRadius: '10px',
    padding: '25px',
    height: 'fit-content',
  },
  button: {
    display: 'inline-block',
    background: '#292929',
    color: 'white',
    border: 'none',
    borderRadius: '5px',
    padding: '12px 20px',
    textDecoration: 'none',
    cursor: 'pointer',
  },
  checkoutButton: {
    width: '100%',
    background: '#244b3b',
    color: 'white',
    border: 'none',
    borderRadius: '5px',
    padding: '14px 12px',
    cursor: 'pointer',
    fontWeight: '600',
    marginTop: '12px',
  },
  continueButton: {
    width: '100%',
    background: 'transparent',
    color: '#292929',
    border: '1px solid #292929',
    borderRadius: '5px',
    padding: '12px',
    cursor: 'pointer',
    marginTop: '12px',
  },
}

export default Cart
