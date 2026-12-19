
import React, { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import API_URL from '../services/api'

function ProductSection() {
  const [cart, setCart] = useState([])
  const [wishlist, setWishlist] = useState([])
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const navigate = useNavigate()

  const serverURL = API_URL.replace('/api', '')

  const getToken = () => localStorage.getItem('token')

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await fetch(`${API_URL}/products`)

        if (!response.ok) {
          throw new Error('Failed to fetch products')
        }

        const data = await response.json()
        setProducts((data.products || []).slice(0, 8))
      } catch (error) {
        setError(error.message)
      } finally {
        setLoading(false)
      }
    }

    const fetchUserItems = async () => {
      const token = getToken()
      if (!token) return

      try {
        const [cartResponse, wishlistResponse] = await Promise.all([
          fetch(`${API_URL}/cart`, {
            headers: { Authorization: `Bearer ${token}` },
          }),
          fetch(`${API_URL}/wishlist`, {
            headers: { Authorization: `Bearer ${token}` },
          }),
        ])

        if (cartResponse.ok) {
          const cartData = await cartResponse.json()
          setCart(
            (cartData.cart?.items || []).map(
              (item) => item.product?._id
            ).filter(Boolean)
          )
        }

        if (wishlistResponse.ok) {
          const wishlistData = await wishlistResponse.json()
          setWishlist(
            (wishlistData.wishlist?.products || []).map(
              (product) => product._id
            )
          )
        }
      } catch (error) {
        console.error('Unable to load user items:', error)
      }
    }

    fetchProducts()
    fetchUserItems()
  }, [])

  const addToCart = async (product) => {
    const token = getToken()

    if (!token) {
      alert('Please login to add products to your cart.')
      navigate('/login')
      return
    }

    try {
      const response = await fetch(`${API_URL}/cart/add`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          productId: product._id,
          quantity: 1,
        }),
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || 'Unable to add product')
      }

      setCart((previous) =>
        previous.includes(product._id)
          ? previous
          : [...previous, product._id]
      )

      alert('Product added to cart successfully!')
    } catch (error) {
      alert(error.message)
    }
  }

  const addToWishlist = async (product) => {
    const token = getToken()

    if (!token) {
      alert('Please login to add products to your wishlist.')
      navigate('/login')
      return
    }

    try {
      const response = await fetch(`${API_URL}/wishlist/add`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          productId: product._id,
        }),
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || 'Unable to add to wishlist')
      }

      setWishlist((previous) =>
        previous.includes(product._id)
          ? previous
          : [...previous, product._id]
      )

      alert(data.message || 'Product added to wishlist!')
    } catch (error) {
      alert(error.message)
    }
  }

  return (
    <section className="products-section">
      <div className="products-heading">
        <div>
          <span className="section-label">HANDPICKED FOR YOU</span>
          <h2>Featured Products<span>.</span></h2>
          <p>Thoughtful picks for your everyday style.</p>
        </div>

        <div className="products-count">
          {cart.length} ITEMS IN CART
        </div>
      </div>

      {loading && (
        <p className="products-message">Loading products...</p>
      )}

      {error && (
        <p className="products-message">{error}</p>
      )}

      {!loading && !error && (
        <div className="products-container">
          {products.map((product) => {
            const isAdded = cart.includes(product._id)
            const isWishlisted = wishlist.includes(product._id)
            const discount = Math.round(product.discountPercentage || 0)

            const oldPrice = discount > 0
              ? Math.round(product.price / (1 - discount / 100))
              : product.price

            const image = product.thumbnail
              ? product.thumbnail.startsWith('http')
                ? product.thumbnail
                : `${serverURL}${product.thumbnail}`
              : ''

            return (
              <div className="product-card" key={product._id}>
                <div className="product-image">
                  <img
                    src={image}
                    alt={product.title}
                  />

                  {discount > 0 && (
                    <span className="product-discount">
                      {discount}% OFF
                    </span>
                  )}
                </div>

                <div className="product-info">
                  <div className="product-meta">
                    <span className="product-category">
                      {product.category}
                    </span>

                    <span className="product-rating">
                      ★ {product.rating || 0}
                    </span>
                  </div>

                  <h3>{product.title}</h3>

                  <div className="product-prices">
                    <strong>
                      ₹{Number(product.price).toLocaleString('en-IN')}
                    </strong>

                    {discount > 0 && (
                      <del>
                        ₹{oldPrice.toLocaleString('en-IN')}
                      </del>
                    )}
                  </div>

                  <Link
                    to={`/product/${product._id}`}
                    className="view-product-btn"
                  >
                    View Details
                  </Link>

                  <button
                    className={`add-cart-btn ${isAdded ? 'added' : ''}`}
                    onClick={() => addToCart(product)}
                  >
                    {isAdded ? 'Add Again' : 'Add to Cart'}
                  </button>

                  <button
                    onClick={() => addToWishlist(product)}
                    style={{
                      width: '100%',
                      marginTop: '8px',
                      padding: '10px',
                      background: '#fff',
                      border: '1px solid #292929',
                      borderRadius: '5px',
                      color: '#292929',
                      cursor: 'pointer',
                    }}
                  >
                    {isWishlisted ? '♥ Added to Wishlist' : '♡ Add to Wishlist'}
                  </button>
                </div>
              </div>
            )
          })}
        </div>
      )}
    </section>
  )
}

export default ProductSection
