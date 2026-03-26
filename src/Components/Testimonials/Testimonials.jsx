import React from 'react'
import './Testimonials.css'

const sample = [
  {
    name: 'Aisha Khan',
    role: 'Frontend Developer',
    text: 'Edusity helped me land my first frontend role — the projects and mentors were fantastic.',
    avatar: 'https://i.pravatar.cc/80?img=32'
  },
  {
    name: 'Ravi Patel',
    role: 'Data Analyst',
    text: 'The curriculum was concise and practical. I gained the confidence to apply for real jobs.',
    avatar: 'https://i.pravatar.cc/80?img=12'
  },
  {
    name: 'Sara Lee',
    role: 'UX Designer',
    text: 'Hands-on tasks and feedback made all the difference — highly recommended.',
    avatar: 'https://i.pravatar.cc/80?img=48'
  }
]

const Testimonials = () => {
  return (
    <section className="testimonials-section">
      <div className="testimonials-side">
        <div className="heading">
          <h2>What Our Students Say</h2>
          <p className="subtitle">Real stories from learners who transformed their careers.</p>
        </div>

        <div className="testimonials-list">
          {sample.map((t, i) => (
            <article className="testimonial-card" key={i}>
              <p className="quote">“{t.text}”</p>
              <div className="author">
                <img src={t.avatar} alt={t.name} />
                <div className="meta">
                  <h4>{t.name}</h4>
                  <span className="role">{t.role}</span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      <div className="visual-side">
        <div className="visual-content">
          <h3>Join thousands of learners</h3>
          <p>Build skills, finish projects, and get hired.</p>
        </div>
      </div>
    </section>
  )
}

export default Testimonials
