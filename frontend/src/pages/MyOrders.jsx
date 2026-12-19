import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import API_URL from '../services/api'

function MyOrders() {
  const [orders, setOrders] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const getImageUrl = (image) => {
    if (!image) return ''
    if (image.startsWith('http')) return image
    return `${API_URL.replace('/api', '')}${image}`
  }

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const token = localStorage.getItem('token')

        if (!token) {
          setError('Please login to view your orders.')
          return
        }

        const response = await fetch(`${API_URL}/orders/my-orders`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        })

        const data = await response.json()

        if (!response.ok) {
          throw new Error(data.message || 'Unable to load orders.')
        }

        setOrders(data.orders || [])
      } catch (err) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }

    fetchOrders()
  }, [])

  const formatDate = (date) => {
    return new Date(date).toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    })
  }

  if (loading) {
    return <div style={styles.message}>Loading your orders...</div>
  }

  if (error) {
    return (
      <div style={styles.message}>
        <h2>{error}</h2>
        <Link to="/login" style={styles.button}>Login</Link>
      </div>
    )
  }

  return (
    <div style={styles.page}>
      <div style={styles.header}>
        <div>
          <h1>My Orders</h1>
          <p>Track and manage your NaxCart orders.</p>
        </div>
        <Link to="/" style={styles.backButton}>Back to Home</Link>
      </div>

      {orders.length === 0 ? (
        <div style={styles.empty}>
          <h2>No orders yet!</h2>
          <p>Your placed orders will appear here.</p>
          <Link to="/shop" style={styles.button}>Start Shopping</Link>
        </div>
      ) : (
        <div style={styles.orderList}>
          {orders.map((order) => (
            <div key={order._id} style={styles.orderCard}>
              <div style={styles.orderHeader}>
                <div>
                  <strong>Order ID: {order._id}</strong>
                  <p style={styles.date}>Ordered on {formatDate(order.createdAt)}</p>
                </div>
                <span style={styles.status}>{order.orderStatus}</span>
              </div>

              <div style={styles.products}>
                {order.items.map((item, index) => {
                  const product = item.product

                  return (
                    <div key={product?._id || index} style={styles.product}>
                      {product?.thumbnail ? (
                        <img
                          src={getImageUrl(product.thumbnail)}
                          alt={product.title || 'Product'}
                          style={styles.image}
                        />
                      ) : (
                        <div style={styles.imagePlaceholder}>No Image</div>
                      )}

                      <div style={styles.productInfo}>
                        <strong>{product?.title || 'Product unavailable'}</strong>
                        <p>Quantity: {item.quantity}</p>
                        <p>Price: ₹{Number(item.price).toLocaleString('en-IN')}</p>
                      </div>
                    </div>
                  )
                })}
              </div>

              <div style={styles.footer}>
                <div>
                  <p>Payment: {order.paymentMethod}</p>
                  <p>Payment Status: {order.paymentStatus}</p>
                </div>
                <strong>Total: ₹{Number(order.totalAmount).toLocaleString('en-IN')}</strong>
              </div>

              {order.shippingAddress && (
                <div style={styles.address}>
                  <strong>Delivery Address</strong>
                  <p>
                    {order.shippingAddress.fullName}, {order.shippingAddress.address},
                    {' '}{order.shippingAddress.city}, {order.shippingAddress.state}
                    {' '}- {order.shippingAddress.pincode}
                  </p>
                  <p>Phone: {order.shippingAddress.phone}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

const styles = {
  page: {
    minHeight: '100vh',
    background: '#f8f7f3',
    padding: '45px 7%',
    color: '#263b31',
  },
  header: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: '15px',
    marginBottom: '30px',
  },
  backButton: {
    color: '#244b3b',
    textDecoration: 'none',
    fontWeight: '600',
  },
  orderList: {
    display: 'grid',
    gap: '22px',
  },
  orderCard: {
    background: '#fff',
    border: '1px solid #e8e5dc',
    borderRadius: '12px',
    padding: '22px',
  },
  orderHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: '12px',
    borderBottom: '1px solid #eee',
    paddingBottom: '15px',
  },
  date: {
    color: '#777',
    fontSize: '13px',
    marginBottom: 0,
  },
  status: {
    background: '#e8f1e9',
    color: '#244b3b',
    padding: '7px 13px',
    borderRadius: '20px',
    fontSize: '13px',
    fontWeight: '600',
  },
  products: {
    display: 'grid',
    gap: '15px',
    padding: '18px 0',
  },
  product: {
    display: 'flex',
    alignItems: 'center',
    gap: '16px',
  },
  image: {
    width: '75px',
    height: '85px',
    objectFit: 'contain',
    background: '#f8f7f3',
    borderRadius: '8px',
  },
  imagePlaceholder: {
    width: '75px',
    height: '85px',
    background: '#f1f0eb',
    display: 'grid',
    placeItems: 'center',
    fontSize: '11px',
  },
  productInfo: {
    lineHeight: 1.5,
  },
  footer: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: '12px',
    borderTop: '1px solid #eee',
    paddingTop: '15px',
  },
  address: {
    marginTop: '15px',
    padding: '14px',
    background: '#f8f7f3',
    borderRadius: '8px',
    fontSize: '13px',
  },
  empty: {
    textAlign: 'center',
    background: '#fff',
    padding: '65px 20px',
    borderRadius: '12px',
  },
  message: {
    textAlign: 'center',
    padding: '100px 20px',
  },
  button: {
    display: 'inline-block',
    background: '#244b3b',
    color: '#fff',
    padding: '12px 22px',
    borderRadius: '6px',
    textDecoration: 'none',
    marginTop: '15px',
  },
}

export default MyOrders
