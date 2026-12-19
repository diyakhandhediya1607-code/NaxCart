
import React, { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import API_URL from '../services/api'
import './ProductDetails.css'

function ProductDetails() {
  const { id } = useParams()
  const [product, setProduct] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const response = await fetch(`${API_URL}/products/${id}`)
        const data = await response.json()

        if (!response.ok || !data.success) {
          throw new Error(data.message || 'Product not found')
        }

        setProduct(data.product)
      } catch (err) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }

    fetchProduct()
  }, [id])

  if (loading) return <div className="product-loading">Loading product...</div>
  if (error) return <div className="product-error">{error}</div>
  if (!product) return null

  const image = product.thumbnail?.startsWith('http')
    ? product.thumbnail
    : `http://localhost:5000${product.thumbnail}`

  return (
    <div className="product-details-page">
      <div className="product-breadcrumb">
        <Link to="/">Home</Link>
        <span>/</span>
        <Link to="/shop">Shop</Link>
        <span>/</span>
        <span>{product.title}</span>
      </div>

      <div className="product-details-container">
        <div className="product-details-image">
          <img src={image} alt={product.title} />
        </div>

        <div className="product-details-info">
          <span className="product-category">{product.category}</span>

          <h1>{product.title}</h1>

          <div className="product-rating">
            <span>★</span> {product.rating || 'Not rated'}
          </div>

          <p className="product-description">
            {product.description}
          </p>

          <div className="product-price">
            ₹{Number(product.price).toLocaleString('en-IN')}
          </div>

          {product.discountPercentage > 0 && (
          <p className="product-details-discount">
              {product.discountPercentage}% Discount
            </p>
          )}

          <div className="product-information">
            <p><strong>Brand:</strong> {product.brand}</p>
            <p><strong>Category:</strong> {product.category}</p>
            <p><strong>Availability:</strong> 
              <span className={product.stock > 0 ? 'in-stock' : 'out-stock'}>
                {product.stock > 0 ? ' In Stock' : ' Out of Stock'}
              </span>
            </p>
          </div>

          <div className="product-details-actions">
            <Link to="/shop" className="back-to-shop">
              Continue Shopping
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ProductDetails
