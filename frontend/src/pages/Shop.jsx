import React, { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import API_URL from '../services/api'
import Navbar from '../components/Navbar'
import './Shop.css'

function Shop() {
  const [products, setProducts] = useState([])
  const [cart, setCart] = useState([])
  const [wishlist, setWishlist] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('all')
  const [sort, setSort] = useState('default')

  const navigate = useNavigate()

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await fetch(`${API_URL}/products`)

        if (!response.ok) {
          throw new Error('Failed to fetch products')
        }

        const data = await response.json()
        setProducts(data.products || [])
      } catch (error) {
        setError(error.message)
      } finally {
        setLoading(false)
      }
    }

    const fetchUserItems = async () => {
      const token = localStorage.getItem('token')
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
          const data = await cartResponse.json()
          setCart(
            (data.cart?.items || [])
              .map((item) => item.product?._id)
              .filter(Boolean)
          )
        }

        if (wishlistResponse.ok) {
          const data = await wishlistResponse.json()
          setWishlist(
            (data.wishlist?.products || []).map((item) => item._id)
          )
        }
      } catch (error) {
        console.error('Unable to load cart and wishlist:', error)
      }
    }

    fetchProducts()
    fetchUserItems()
  }, [])

  const addToCart = async (product) => {
    const token = localStorage.getItem('token')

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
    const token = localStorage.getItem('token')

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

  let filteredProducts = products.filter((product) => {
    const searchText = search.toLowerCase().trim()

    const matchesSearch =
      (product.title || '').toLowerCase().includes(searchText) ||
      (product.category || '').toLowerCase().includes(searchText) ||
      (product.brand || '').toLowerCase().includes(searchText) ||
      (product.description || '').toLowerCase().includes(searchText)

    const matchesCategory =
      category === 'all' ||
      (product.category || '').toLowerCase() === category

    return matchesSearch && matchesCategory
  })

  if (sort === 'low') {
    filteredProducts.sort((a, b) => a.price - b.price)
  } else if (sort === 'high') {
    filteredProducts.sort((a, b) => b.price - a.price)
  } else if (sort === 'rating') {
    filteredProducts.sort((a, b) => b.rating - a.rating)
  }

  return (
    <div className="shop-page">
      <Navbar />

      <div className="shop-banner">
        <span>EXPLORE OUR COLLECTION</span>
        <h1>Find Your Perfect Style<span>.</span></h1>
        <p>Discover products you'll love, selected just for you.</p>
      </div>

      <div className="shop-container">
        <div className="shop-toolbar">
          <div>
            <h2>Our Collection</h2>
            <p>{filteredProducts.length} products available</p>
          </div>

          <input
            type="text"
            placeholder="Search products..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            <option value="all">All Categories</option>
            <option value="electronics">Electronics</option>
            <option value="fashion">Fashion</option>
            <option value="accessories">Accessories</option>
            <option value="lifestyle">Lifestyle</option>
          </select>

          <select
            value={sort}
            onChange={(e) => setSort(e.target.value)}
          >
            <option value="default">Sort By</option>
            <option value="low">Price: Low to High</option>
            <option value="high">Price: High to Low</option>
            <option value="rating">Top Rated</option>
          </select>
        </div>

        {loading && (
          <p className="shop-message">Loading products...</p>
        )}

        {error && (
          <p className="shop-message">{error}</p>
        )}

        {!loading && !error && (
          <div className="shop-grid">
            {filteredProducts.map((product) => {
              const isAdded = cart.includes(product._id)
              const isWishlisted = wishlist.includes(product._id)

              return (
                <div className="shop-product-card" key={product._id}>
                  <div className="shop-product-image">
                    <img
                      src={
                        product.thumbnail
                          ? product.thumbnail.startsWith('http')
                            ? product.thumbnail
                            : `http://localhost:5000${product.thumbnail}`
                          : '/placeholder.png'
                      }
                      alt={product.title}
                    />

                    <span>
                      {Math.round(product.discountPercentage || 0)}% OFF
                    </span>
                  </div>

                  <div className="shop-product-info">
                    <div className="shop-product-meta">
                      <span>{product.category}</span>
                      <span>&#9733; {product.rating || 0}</span>
                    </div>

                    <h3>{product.title}</h3>

                    <div className="shop-product-price">
                      <strong>
                        &#8377;{Number(product.price || 0).toLocaleString('en-IN')}
                      </strong>
                    </div>

                    <Link to={`/product/${product._id}`}>
                      View Details
                    </Link>

                    <button
                      onClick={() => addToCart(product)}
                      style={styles.cartButton}
                    >
                      {isAdded ? 'Add Again' : 'Add to Cart'}
                    </button>

                    <button
                      onClick={() => addToWishlist(product)}
                      style={styles.wishlistButton}
                    >
                      {isWishlisted ? '♥ Added to Wishlist' : '♡ Add to Wishlist'}
                    </button>
                  </div>
                </div>
              )
            })}
          </div>
        )}

        {!loading && !error && filteredProducts.length === 0 && (
          <p className="shop-message">No products found.</p>
        )}
      </div>
    </div>
  )
}

const styles = {
  cartButton: {
    width: '100%',
    padding: '11px',
    marginTop: '12px',
    background: '#292929',
    color: '#fff',
    border: 'none',
    borderRadius: '5px',
    cursor: 'pointer',
  },
  wishlistButton: {
    width: '100%',
    padding: '10px',
    marginTop: '8px',
    background: '#fff',
    color: '#292929',
    border: '1px solid #292929',
    borderRadius: '5px',
    cursor: 'pointer',
  },
}

export default Shop
