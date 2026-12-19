
import React, { useState } from 'react'
import Navbar from '../components/Navbar'
import './Contact.css'

function Contact() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  })

  const [sent, setSent] = useState(false)

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    })
    setSent(false)
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setSent(true)

    setForm({
      name: '',
      email: '',
      subject: '',
      message: ''
    })
  }

  return (
    <div className="contact-page">
      <Navbar />

      <section className="contact-hero">
        <span>WE'RE HERE TO HELP</span>
        <h1>Contact Us</h1>
        <p>
          Have a question or need assistance?
          We'd love to hear from you.
        </p>
      </section>

      <main className="contact-layout">

        <aside className="contact-info">
          <span className="contact-eyebrow">
            GET IN TOUCH
          </span>

          <h2>Let's talk about it.</h2>

          <p>
            Send us your questions, feedback or suggestions
            using the contact form. Our team will be happy
            to help.
          </p>

          <div className="contact-detail">
            <b>Email</b>
            <span>support@naxcart.com</span>
          </div>

          <div className="contact-detail">
            <b>Website</b>
            <span>www.naxcart.com</span>
          </div>

          <div className="contact-note">
            Thank you for choosing NaxCart.
          </div>
        </aside>

        <form
          className="contact-form"
          onSubmit={handleSubmit}
        >
          <h2>Send a Message</h2>

          {sent && (
            <div className="contact-success">
              Thank you! Your message has been recorded.
            </div>
          )}

          <label>
            Your Name
            <input
              type="text"
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="Enter your name"
              required
            />
          </label>

          <label>
            Email Address
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              placeholder="Enter your email"
              required
            />
          </label>

          <label>
            Subject
            <input
              type="text"
              name="subject"
              value={form.subject}
              onChange={handleChange}
              placeholder="What is this about?"
              required
            />
          </label>

          <label>
            Message
            <textarea
              name="message"
              value={form.message}
              onChange={handleChange}
              placeholder="Write your message..."
              rows="5"
              required
            />
          </label>

          <button type="submit">
            Send Message
          </button>

          <small>
            This is a front-end demo contact form.
          </small>
        </form>

      </main>

      <footer className="contact-footer">
        © {new Date().getFullYear()} NaxCart.
        All rights reserved.
      </footer>
    </div>
  )
}

export default Contact
