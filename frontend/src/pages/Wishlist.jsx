
import React, { useCallback, useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import API_URL from '../services/api'

function Wishlist() {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const navigate = useNavigate()

  const getImage = (image) => {
    if (!image) return 'https://placehold.co/300x300?text=Product'

    return image.startsWith('http')
      ? image
      : `${API_URL.replace('/api', '')}${image}`
  }

  const fetchWishlist = useCallback(async () => {
    const token = localStorage.getItem('token')

    if (!token) {
      setProducts([])
      setLoading(false)
      return
    }

    try {
      setLoading(true)
      setError('')

      const response = await fetch(`${API_URL}/wishlist`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || 'Unable to load wishlist')
      }

      const savedProducts = data.wishlist?.products || []
      setProducts(savedProducts.filter(Boolean))
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    fetchWishlist()
  }, [fetchWishlist])

  const removeProduct = async (productId) => {
    const token = localStorage.getItem('token')

    try {
      const response = await fetch(
        `${API_URL}/wishlist/remove/${productId}`,
        {
          method: 'DELETE',
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      )

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || 'Unable to remove product')
      }

      setProducts((previous) =>
        previous.filter((product) => product._id !== productId)
      )
    } catch (err) {
      alert(err.message)
    }
  }

  const clearWishlist = async () => {
    if (!window.confirm('Are you sure you want to clear your wishlist?')) {
      return
    }

    const token = localStorage.getItem('token')

    try {
      const response = await fetch(`${API_URL}/wishlist/clear`, {
        method: 'DELETE',
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || 'Unable to clear wishlist')
      }

      setProducts([])
    } catch (err) {
      alert(err.message)
    }
  }

  if (!localStorage.getItem('token')) {
    return (
      <div style={styles.center}>
        <h2>Please login to view your wishlist</h2>
        <p>Save your favourite products for later.</p>
        <button
          style={styles.button}
          onClick={() => navigate('/login')}
        >
          Login / Create Account
        </button>
      </div>
    )
  }

  if (loading) {
    return <div style={styles.center}>Loading wishlist...</div>
  }

  return (
    <div style={styles.page}>
      <div style={styles.heading}>
        <div>
          <span style={styles.label}>YOUR FAVOURITES</span>
          <h1>My Wishlist</h1>
          <p>{products.length} saved products</p>
        </div>

        {products.length > 0 && (
          <button style={styles.clearButton} onClick={clearWishlist}>
            Clear Wishlist
          </button>
        )}
      </div>

      {error && <p style={styles.error}>{error}</p>}

      {!error && products.length === 0 ? (
        <div style={styles.center}>
          <h2>Your wishlist is empty</h2>
          <p>Save products you love and find them here.</p>
          <Link to="/shop" style={styles.button}>
            Explore Products
          </Link>
        </div>
      ) : (
        <div style={styles.grid}>
          {products.map((product) => (
            <div key={product._id} style={styles.card}>
              <Link to={`/product/${product._id}`}>
                <img
                  src={getImage(product.thumbnail)}
                  alt={product.title || 'Product'}
                  style={styles.image}
                />
              </Link>

              <div style={styles.details}>
                <h3>{product.title || 'Product'}</h3>

                <strong>
                  ₹{Number(product.price || 0).toLocaleString('en-IN')}
                </strong>

                <Link
                  to={`/product/${product._id}`}
                  style={styles.viewButton}
                >
                  View Product
                </Link>

                <button
                  style={styles.removeButton}
                  onClick={() => removeProduct(product._id)}
                >
                  Remove
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

const styles = {
  page: {
    maxWidth: '1200px',
    margin: '40px auto',
    padding: '20px',
    color: '#263b31',
  },
  heading: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: '15px',
    marginBottom: '30px',
  },
  label: {
    color: '#c9876b',
    fontSize: '12px',
    fontWeight: '700',
    letterSpacing: '2px',
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))',
    gap: '25px',
  },
  card: {
    border: '1px solid #eeeae2',
    borderRadius: '10px',
    overflow: 'hidden',
    background: '#fff',
  },
  image: {
    width: '100%',
    height: '220px',
    objectFit: 'contain',
    background: '#fbfaf6',
    padding: '12px',
  },
  details: {
    padding: '15px',
    display: 'flex',
    flexDirection: 'column',
    gap: '12px',
  },
  center: {
    textAlign: 'center',
    padding: '100px 20px',
    color: '#263b31',
  },
  button: {
    display: 'inline-block',
    background: '#244b3b',
    color: '#fff',
    padding: '12px 22px',
    borderRadius: '5px',
    textDecoration: 'none',
    border: 'none',
    cursor: 'pointer',
    marginTop: '15px',
  },
  viewButton: {
    textAlign: 'center',
    background: '#244b3b',
    color: '#fff',
    padding: '10px',
    borderRadius: '5px',
    textDecoration: 'none',
  },
  removeButton: {
    background: 'transparent',
    color: '#a34e42',
    border: '1px solid #a34e42',
    padding: '9px',
    borderRadius: '5px',
    cursor: 'pointer',
  },
  clearButton: {
    background: 'transparent',
    border: '1px solid #a34e42',
    color: '#a34e42',
    padding: '10px 16px',
    borderRadius: '5px',
    cursor: 'pointer',
  },
  error: {
    color: '#b42318',
    padding: '12px',
    background: '#fff1f0',
    borderRadius: '6px',
  },
}

export default Wishlist
