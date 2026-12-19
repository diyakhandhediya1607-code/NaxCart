
import React from 'react'
import {
  FaTruck,
  FaShieldAlt,
  FaUndo,
  FaHeadset
} from 'react-icons/fa'

function WhyChooseUs() {
  const features = [
    {
      id: 1,
      icon: <FaTruck />,
      title: 'Free & Fast Delivery',
      description: 'Enjoy free shipping on orders above ₹999.'
    },
    {
      id: 2,
      icon: <FaShieldAlt />,
      title: 'Secure Payments',
      description: 'Your payments are always safe and protected.'
    },
    {
      id: 3,
      icon: <FaUndo />,
      title: 'Easy Returns',
      description: 'Hassle-free returns for a better shopping experience.'
    },
    {
      id: 4,
      icon: <FaHeadset />,
      title: '24/7 Customer Support',
      description: 'We are always here to help you.'
    }
  ]

  return (
    <section className="why-section">
      <div className="why-heading">
        <span className="section-label">THE NAXCART PROMISE</span>
        <h2>Shopping Made Better<span>.</span></h2>
        <p>Everything you need for a smooth shopping experience.</p>
      </div>

      <div className="why-grid">
        {features.map((feature) => (
          <div className="why-card" key={feature.id}>
            <div className="why-icon">
              {feature.icon}
            </div>

            <h3>{feature.title}</h3>
            <p>{feature.description}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

export default WhyChooseUs
