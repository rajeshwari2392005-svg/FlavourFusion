function Contact() {
  return (
    <section id="contact" className="contact">
      <div className="contact-header">
        <h2>Get In Touch</h2>
        <p>
          Have questions, feedback, or collaboration ideas? We'd love to hear
          from you.
        </p>
      </div>

      <div className="contact-cards">
        <div className="info-card">
          <h3>📍 Address</h3>
          <p>Coimbatore, Tamil Nadu</p>
        </div>

        <div className="info-card">
          <h3>📞 Phone</h3>
          <p>+91 98765 43210</p>
        </div>

        <div className="info-card">
          <h3>✉️ Email</h3>
          <p>hello@flavourfusion.com</p>
        </div>
      </div>

      <div className="contact-container">
        <form className="contact-form">
          <input type="text" placeholder="Your Name" />
          <input type="email" placeholder="Your Email" />
          <input type="text" placeholder="Subject" />
          <textarea placeholder="Write your message..."></textarea>
          <button type="submit">📩 Send Message</button>
        </form>
      </div>
    </section>
  );
}

export default Contact;