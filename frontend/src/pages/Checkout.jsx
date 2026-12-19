import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import API_URL from '../services/api'

function Checkout() {
  const navigate = useNavigate()
  const token = localStorage.getItem('token')

  const [cart, setCart] = useState([])
  const [loading, setLoading] = useState(true)
  const [placing, setPlacing] = useState(false)
  const [paymentMethod, setPaymentMethod] = useState("COD")
  const [error, setError] = useState('')
  const [address, setAddress] = useState({
    fullName: '',
    phone: '',
    address: '',
    city: '',
    state: '',
    pincode: '',
  })

  useEffect(() => {
    if (!token) {
      navigate('/login')
      return
    }

    const loadCart = async () => {
      try {
        const response = await fetch(`${API_URL}/cart`, {
          headers: { Authorization: `Bearer ${token}` },
        })

        const data = await response.json()
        if (!response.ok) throw new Error(data.message || 'Unable to load cart')

        const items = data.cart?.items || []
        if (!items.length) {
          navigate('/cart')
          return
        }

        setCart(items)
      } catch (err) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }

    loadCart()
  }, [navigate, token])

  const total = cart.reduce(
    (sum, item) => sum + (item.product?.price || 0) * item.quantity,
    0
  )

  const handleChange = (e) => {
    setAddress({ ...address, [e.target.name]: e.target.value })
  }

  const placeOrder = async (e) => {
    e.preventDefault()
    setError('')
    setPlacing(true)

    try {
      if (paymentMethod === 'Online') {
        const demoSuccess = window.confirm(
          'NAXCART DEMO PAYMENT\n\nOK = Simulate Successful Payment\nCancel = Simulate Failed Payment\n\nNo real money will be charged.'
        )

        if (!demoSuccess) {
          throw new Error('Demo payment failed. No order was placed.')
        }
      }

      const response = await fetch(`${API_URL}/orders/place`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          shippingAddress: address,
          paymentMethod: paymentMethod,
        }),
      })

      const data = await response.json()
      if (!response.ok) throw new Error(data.message || 'Order failed')

      navigate('/order-success', {
        state: { order: data.order },
      })
    } catch (err) {
      setError(err.message)
    } finally {
      setPlacing(false)
    }
  }

  if (loading) return <div style={styles.center}>Loading checkout...</div>

  return (
    <div style={styles.page}>
      <style>{`
        .checkout-heading {
          animation: fadeDown 0.7s ease both;
        }

        .checkout-form {
          animation: slideUp 0.7s ease both;
          transition: box-shadow 0.3s ease, transform 0.3s ease;
        }

        .checkout-form:hover {
          box-shadow: 0 14px 35px rgba(36, 75, 59, 0.09);
        }

        .checkout-summary {
          animation: slideUp 0.9s ease both;
          transition: transform 0.3s ease, box-shadow 0.3s ease;
        }

        .checkout-summary:hover {
          transform: translateY(-5px);
          box-shadow: 0 16px 35px rgba(36, 75, 59, 0.12);
        }

        .checkout-input {
          width: 100%;
          box-sizing: border-box;
          padding: 13px 14px;
          border: 1px solid #e3e0d8;
          border-radius: 7px;
          outline: none;
          font-size: 14px;
          background: #fff;
          transition: border-color 0.25s ease, box-shadow 0.25s ease,
                      transform 0.25s ease;
        }

        .checkout-input:focus {
          border-color: #527b65;
          box-shadow: 0 0 0 3px rgba(82, 123, 101, 0.13);
          transform: translateY(-2px);
        }

        .payment-card {
          background: linear-gradient(120deg, #f3f5ef, #faf8f2);
          border: 1px solid #e4e9df;
          padding: 17px;
          border-radius: 9px;
          margin-bottom: 22px;
          transition: transform 0.3s ease, border-color 0.3s ease;
        }

        .payment-card:hover {
          transform: translateY(-3px);
          border-color: #9caf9b;
        }

        .place-order-btn {
          background: #244b3b;
          color: white;
          border: none;
          border-radius: 7px;
          padding: 15px 22px;
          cursor: pointer;
          width: 100%;
          font-size: 15px;
          font-weight: 600;
          transition: background 0.3s ease, transform 0.3s ease,
                      box-shadow 0.3s ease;
        }

        .place-order-btn:hover:not(:disabled) {
          background: #183b2d;
          transform: translateY(-3px);
          box-shadow: 0 9px 20px rgba(36, 75, 59, 0.22);
        }

        .place-order-btn:disabled {
          opacity: 0.65;
          cursor: not-allowed;
        }

        .checkout-summary-item {
          display: flex;
          justify-content: space-between;
          gap: 12px;
          margin: 15px 0;
          padding-bottom: 12px;
          border-bottom: 1px solid #e8e5dd;
          font-size: 14px;
        }

        .checkout-total {
          color: #244b3b;
          font-size: 22px;
        }

        @keyframes fadeDown {
          from { opacity: 0; transform: translateY(-18px); }
          to { opacity: 1; transform: translateY(0); }
        }

        @keyframes slideUp {
          from { opacity: 0; transform: translateY(25px); }
          to { opacity: 1; transform: translateY(0); }
        }

        @media (max-width: 750px) {
          .checkout-layout {
            grid-template-columns: 1fr !important;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .checkout-heading, .checkout-form, .checkout-summary {
            animation: none;
          }
          .checkout-input, .payment-card, .place-order-btn {
            transition: none;
          }
        }
      `}</style>

      <div className="checkout-heading">
        <p style={styles.eyebrow}>NAXCART / CHECKOUT</p>
        <h1 style={styles.heading}>Complete Your Order</h1>
        <p style={styles.subtitle}>Just a few details before your order reaches you.</p>

        <div style={styles.steps}>
          <span style={styles.activeStep}>1. Delivery</span>
          <span style={styles.stepLine}></span>
          <span style={styles.inactiveStep}>2. Payment</span>
          <span style={styles.stepLine}></span>
          <span style={styles.inactiveStep}>3. Confirmation</span>
        </div>
      </div>

      {error && <p style={styles.error}>{error}</p>}

      <div className="checkout-layout" style={styles.layout}>
        <form className="checkout-form" style={styles.form} onSubmit={placeOrder}>
          <h2 style={styles.sectionTitle}>Delivery Address</h2>
          <p style={styles.helper}>Enter the address where you want your order delivered.</p>

          {[
            ['fullName', 'Full Name', 'text'],
            ['phone', 'Mobile Number', 'tel'],
            ['address', 'House No. / Street / Area', 'text'],
            ['city', 'City', 'text'],
            ['state', 'State', 'text'],
            ['pincode', 'PIN Code', 'text'],
          ].map(([name, label, type]) => (
            <div key={name} style={styles.field}>
              <label style={styles.label}>{label}</label>
              <input
                className="checkout-input"
                name={name}
                type={type}
                value={address[name]}
                onChange={handleChange}
                required
                maxLength={name === 'phone' ? 10 : name === 'pincode' ? 6 : undefined}
                pattern={name === 'phone' ? '[0-9]{10}' : name === 'pincode' ? '[0-9]{6}' : undefined}
                placeholder={`Enter ${label.toLowerCase()}`}
              />
            </div>
          ))}

          <div style={styles.sectionDivider}></div>

          <h2 style={styles.sectionTitle}>Payment Method</h2>

          <label
            className="payment-card"
            style={{
              display: 'block',
              cursor: 'pointer',
              border: paymentMethod === 'COD' ? '2px solid #527b65' : '1px solid #e4e9df',
              background: paymentMethod === 'COD' ? '#f3f5ef' : '#fff'
            }}
          >
            <div style={styles.paymentRow}>
              <input
                type="radio"
                name="paymentMethod"
                value="COD"
                checked={paymentMethod === 'COD'}
                onChange={() => setPaymentMethod('COD')}
              />
              <span style={styles.codIcon}>₹</span>
              <div>
                <strong style={{ color: '#244b3b' }}>Cash on Delivery</strong>
                <p style={styles.paymentText}>Pay when your order arrives at your doorstep.</p>
              </div>
              {paymentMethod === 'COD' && <span style={styles.selected}>✓</span>}
            </div>
          </label>

          <label
            className="payment-card"
            style={{
              display: 'block',
              cursor: 'pointer',
              border: paymentMethod === 'Online' ? '2px solid #527b65' : '1px solid #e4e9df',
              background: paymentMethod === 'Online' ? '#f3f5ef' : '#fff'
            }}
          >
            <div style={styles.paymentRow}>
              <input
                type="radio"
                name="paymentMethod"
                value="Online"
                checked={paymentMethod === 'Online'}
                onChange={() => setPaymentMethod('Online')}
              />
              <span style={{ ...styles.codIcon, fontSize: '17px' }}>💳</span>
              <div>
                <strong style={{ color: '#244b3b' }}>Online Payment</strong>
                <p style={styles.paymentText}>UPI, Debit/Credit Card, Net Banking</p>
              </div>
              {paymentMethod === 'Online' && <span style={styles.selected}>✓</span>}
            </div>
            {paymentMethod === 'Online' && (
              <p style={{ color: '#9a6b24', fontSize: '12px', margin: '12px 0 0 30px' }}>
                Demo only: UPI, Credit/Debit Card and Net Banking. No real payment is processed.
              </p>
            )}
          </label>

          <button className="place-order-btn" disabled={placing}>
            {placing ? 'Placing Your Order...' : 'Place Order →'}
          </button>
        </form>

        <div className="checkout-summary" style={styles.summary}>
          <h2 style={styles.sectionTitle}>Order Summary</h2>
          <p style={styles.helper}>Your selected products</p>

          {cart.map((item, index) => (
            <div
              key={item.product?._id || index}
              className="checkout-summary-item"
            >
              <span>{item.product?.title} × {item.quantity}</span>
              <strong>
                ₹{((item.product?.price || 0) * item.quantity).toLocaleString('en-IN')}
              </strong>
            </div>
          ))}

          <div style={styles.totalRow}>
            <span>Total Amount</span>
            <strong className="checkout-total">
              ₹{total.toLocaleString('en-IN')}
            </strong>
          </div>

          <div style={styles.secureNote}>
            <span>✓</span>
            <p>Safe and secure checkout</p>
          </div>
        </div>
      </div>
    </div>
  )
}

const styles = {
  page: {
    maxWidth: '1150px',
    margin: '45px auto',
    padding: '20px',
    color: '#263b31',
    fontFamily: 'inherit',
  },
  eyebrow: {
    color: '#8a987e',
    letterSpacing: '3px',
    fontSize: '11px',
    fontWeight: '700',
    marginBottom: '10px',
  },
  heading: {
    fontSize: '34px',
    margin: '0 0 8px',
    color: '#244b3b',
  },
  subtitle: {
    color: '#888',
    marginBottom: '25px',
    fontSize: '14px',
  },
  steps: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
    marginBottom: '30px',
    fontSize: '12px',
    flexWrap: 'wrap',
  },
  activeStep: {
    color: '#244b3b',
    fontWeight: '700',
  },
  inactiveStep: {
    color: '#aaa',
  },
  stepLine: {
    width: '35px',
    height: '1px',
    background: '#ddd',
  },
  layout: {
    display: 'grid',
    gridTemplateColumns: '1.7fr 1fr',
    gap: '25px',
    alignItems: 'start',
  },
  form: {
    border: '1px solid #eeeae2',
    borderRadius: '12px',
    padding: '28px',
    background: '#fff',
  },
  sectionTitle: {
    fontSize: '20px',
    margin: '0 0 8px',
    color: '#263b31',
  },
  helper: {
    color: '#999',
    fontSize: '13px',
    marginBottom: '22px',
  },
  field: {
    display: 'flex',
    flexDirection: 'column',
    gap: '8px',
    marginBottom: '17px',
  },
  label: {
    fontSize: '13px',
    fontWeight: '600',
    color: '#555',
  },
  sectionDivider: {
    height: '1px',
    background: '#eeeae2',
    margin: '28px 0',
  },
  paymentRow: {
    display: 'flex',
    alignItems: 'center',
    gap: '13px',
  },
  codIcon: {
    width: '42px',
    height: '42px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: '50%',
    background: '#e4ebdf',
    color: '#244b3b',
    fontSize: '20px',
    fontWeight: '700',
  },
  paymentText: {
    margin: '5px 0 0',
    fontSize: '12px',
    color: '#888',
  },
  selected: {
    marginLeft: 'auto',
    color: '#244b3b',
    fontSize: '20px',
    fontWeight: 'bold',
  },
  summary: {
    background: '#f8f6f2',
    borderRadius: '12px',
    padding: '25px',
    height: 'fit-content',
    border: '1px solid #eeeae2',
  },
  totalRow: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: '22px',
    paddingTop: '18px',
    borderTop: '1px solid #dedbd2',
    fontWeight: '600',
  },
  secureNote: {
    display: 'flex',
    alignItems: 'center',
    gap: '9px',
    marginTop: '25px',
    padding: '12px',
    background: '#edf2e9',
    borderRadius: '7px',
    color: '#52745b',
    fontSize: '12px',
  },
  error: {
    color: '#b42318',
    background: '#fff1f0',
    padding: '12px',
    borderRadius: '6px',
  },
  center: {
    textAlign: 'center',
    padding: '100px 20px',
  },
}

export default Checkout


