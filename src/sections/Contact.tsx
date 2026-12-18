import { contact } from '../data/contact'

export default function Contact() {
  return (
    <section id="contact" className="section">
      <div className="container contact">
        <h2>Contact</h2>
        <p>The best way to reach me is by email. You can also see my work on GitHub.</p>
        <div className="contact-actions">
          <a className="btn btn-primary" href={`mailto:${contact.email}`}>
            Email me
          </a>
          <a
            className="btn btn-outline"
            href={contact.github}
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub
          </a>
        </div>
        <p className="contact-line">
          <a href={`mailto:${contact.email}`}>{contact.email}</a>
        </p>
      </div>
    </section>
  )
}