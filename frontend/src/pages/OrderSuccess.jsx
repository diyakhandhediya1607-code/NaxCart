import React from 'react'
import { Link, useLocation } from 'react-router-dom'

function OrderSuccess() {
  const { state } = useLocation()
  const order = state?.order

  const confetti = Array.from({ length: 18 }, (_, index) => index)

  return (
    <div className="success-page">
      <style>{`
        .success-page {
          min-height: 100vh;
          background: #f8f7f3;
          display: flex;
          justify-content: center;
          align-items: center;
          padding: 30px 18px;
          font-family: Arial, sans-serif;
          color: #263b31;
          overflow: hidden;
        }

        .success-card {
          width: 100%;
          max-width: 570px;
          background: white;
          border-radius: 20px;
          padding: 45px 30px;
          text-align: center;
          box-shadow: 0 12px 45px rgba(36, 75, 59, 0.09);
          animation: card-enter 0.7s ease-out both;
          position: relative;
          overflow: hidden;
        }

        .success-icon {
          width: 105px;
          height: 105px;
          margin: 0 auto 25px;
          border-radius: 50%;
          background: #e8f4eb;
          display: flex;
          align-items: center;
          justify-content: center;
          animation: icon-pop 0.65s 0.2s cubic-bezier(.18,.89,.32,1.4) both;
        }

        .success-icon svg {
          width: 65px;
          height: 65px;
        }

        .success-circle {
          fill: none;
          stroke: #39845b;
          stroke-width: 3;
          stroke-dasharray: 190;
          stroke-dashoffset: 190;
          animation: draw-circle 0.8s 0.45s ease forwards;
        }

        .success-tick {
          fill: none;
          stroke: #39845b;
          stroke-width: 4;
          stroke-linecap: round;
          stroke-linejoin: round;
          stroke-dasharray: 55;
          stroke-dashoffset: 55;
          animation: draw-tick 0.45s 1.1s ease forwards;
        }

        .success-title {
          font-size: 29px;
          margin: 0 0 12px;
          animation: fade-up 0.6s 0.65s both;
        }

        .success-subtitle {
          color: #777;
          font-size: 15px;
          line-height: 1.7;
          animation: fade-up 0.6s 0.8s both;
        }

        .order-details {
          background: #f8f7f3;
          border-radius: 12px;
          padding: 20px;
          margin: 28px 0;
          text-align: left;
          animation: fade-up 0.6s 1s both;
        }

        .detail-row {
          display: flex;
          justify-content: space-between;
          gap: 12px;
          padding: 9px 0;
          font-size: 14px;
          border-bottom: 1px solid #e8e5dc;
        }

        .detail-row:last-child {
          border-bottom: none;
        }

        .detail-label {
          color: #777;
        }

        .detail-value {
          font-weight: 600;
          text-align: right;
          overflow-wrap: anywhere;
        }

        .success-actions {
          display: flex;
          justify-content: center;
          flex-wrap: wrap;
          gap: 12px;
          animation: fade-up 0.6s 1.2s both;
        }

        .success-btn {
          display: inline-block;
          padding: 13px 23px;
          border-radius: 7px;
          text-decoration: none;
          font-size: 14px;
          font-weight: 600;
          transition: transform 0.2s, background 0.2s;
        }

        .success-btn:hover {
          transform: translateY(-3px);
        }

        .primary-btn {
          background: #244b3b;
          color: white;
        }

        .primary-btn:hover {
          background: #183729;
        }

        .secondary-btn {
          border: 1px solid #244b3b;
          color: #244b3b;
          background: white;
        }

        .confetti-area {
          position: absolute;
          inset: 0;
          pointer-events: none;
          overflow: hidden;
        }

        .confetti-piece {
          position: absolute;
          top: -20px;
          left: calc(var(--i) * 5.5%);
          width: 8px;
          height: 13px;
          border-radius: 2px;
          background: var(--color);
          animation: confetti-fall 3s var(--delay) ease-in-out infinite;
        }

        @keyframes card-enter {
          from { opacity: 0; transform: translateY(35px) scale(.96); }
          to { opacity: 1; transform: translateY(0) scale(1); }
        }

        @keyframes icon-pop {
          from { opacity: 0; transform: scale(.3); }
          to { opacity: 1; transform: scale(1); }
        }

        @keyframes draw-circle {
          to { stroke-dashoffset: 0; }
        }

        @keyframes draw-tick {
          to { stroke-dashoffset: 0; }
        }

        @keyframes fade-up {
          from { opacity: 0; transform: translateY(15px); }
          to { opacity: 1; transform: translateY(0); }
        }

        @keyframes confetti-fall {
          0% { transform: translateY(-30px) rotate(0deg); opacity: 0; }
          15% { opacity: 1; }
          100% { transform: translateY(650px) rotate(540deg); opacity: 0; }
        }

        @media (max-width: 480px) {
          .success-card { padding: 35px 18px; }
          .success-title { font-size: 23px; }
          .success-btn { padding: 12px 17px; }
        }

        @media (prefers-reduced-motion: reduce) {
          .success-card, .success-icon, .success-title,
          .success-subtitle, .order-details, .success-actions,
          .success-circle, .success-tick, .confetti-piece {
            animation: none !important;
          }
          .success-circle, .success-tick {
            stroke-dashoffset: 0;
          }
        }
      `}</style>

      <div className="success-card">
        <div className="confetti-area" aria-hidden="true">
          {confetti.map((item) => (
            <span
              key={item}
              className="confetti-piece"
              style={{
                '--i': item,
                '--delay': `${(item % 6) * 0.18}s`,
                '--color': ['#c9876b', '#39845b', '#e5c46b', '#8da99a'][item % 4],
              }}
            />
          ))}
        </div>

        <div className="success-icon">
          <svg viewBox="0 0 70 70" aria-hidden="true">
            <circle className="success-circle" cx="35" cy="35" r="30" />
            <path className="success-tick" d="M20 36 L30 46 L51 25" />
          </svg>
        </div>

        <h1 className="success-title">Order Placed Successfully!</h1>
        <p className="success-subtitle">
          Thank you for shopping with NaxCart.
          <br />
          Your order has been received successfully.
        </p>

        {order && (
          <div className="order-details">
            <div className="detail-row">
              <span className="detail-label">Order ID</span>
              <span className="detail-value">{order._id}</span>
            </div>

            <div className="detail-row">
              <span className="detail-label">Total Amount</span>
              <span className="detail-value">
                ₹{Number(order.totalAmount).toLocaleString('en-IN')}
              </span>
            </div>

            <div className="detail-row">
              <span className="detail-label">Payment Method</span>
              <span className="detail-value">{order.paymentMethod || 'COD'}</span>
            </div>

            <div className="detail-row">
              <span className="detail-label">Payment Status</span>
              <span className="detail-value">{order.paymentStatus || 'Pending'}</span>
            </div>

            <div className="detail-row">
              <span className="detail-label">Order Status</span>
              <span className="detail-value">{order.orderStatus || 'Processing'}</span>
            </div>
          </div>
        )}

        <div className="success-actions">
          <Link to="/shop" className="success-btn primary-btn">
            Continue Shopping
          </Link>

          <Link to="/my-orders" className="success-btn secondary-btn">
            View My Orders
          </Link>
        </div>
      </div>
    </div>
  )
}

export default OrderSuccess
