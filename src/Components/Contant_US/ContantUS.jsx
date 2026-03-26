import React from 'react'
import './ContantUS.css'

const ContantUS = () => {
  const handleSubmit = (e) => {
    e.preventDefault()
    const form = new FormData(e.target)
    const name = form.get('name')
    const email = form.get('email')
    alert(`Thanks ${name}! We'll contact you at ${email} soon.`)
    e.target.reset()
  }

  return (
    <section className="contact-section">
      <div className="contact-card">
        <div className="contact-info">
          <h2>Contact Us</h2>
          <p>Feel free to reach out with any questions or inquiries — we're here to help.</p>
          <ul>
            <li>
              <strong>Email:</strong>{' '}
              <a href="mailto:contact@edusity.com">contact@edusity.com</a>
            </li>
            <li>
              <strong>Phone:</strong> +1 (555) 123-4567
            </li>
            <li>
              <strong>Address:</strong> 123 Learning Lane, Education City, ED 45678
            </li>
          </ul>
        </div>

        <form className="contact-form" onSubmit={handleSubmit}>
          <label>
            <span>Name</span>
            <input name="name" type="text" placeholder="Your name" required />
          </label>

          <label>
            <span>Email</span>
            <input name="email" type="email" placeholder="you@example.com" required />
          </label>

          <label>
            <span>Message</span>
            <textarea name="message" rows="5" placeholder="How can we help?" required />
          </label>

          <button type="submit" className="btn">Send Message</button>
        </form>
      </div>
    </section>
  )
}

export default ContantUS
