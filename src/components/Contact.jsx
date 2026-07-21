function Contact() {
  return (
    <section className="contact">
      <h2>Contact Us</h2>

      <div className="contact-container">
        <div className="contact-info">
          <h3>FlavorFusion</h3>
          <p>📍 Coimbatore, Tamil Nadu</p>
          <p>📞 +91 98765 43210</p>
          <p>✉️ contact@flavorfusion.com</p>
        </div>

        <form className="contact-form">
          <input type="text" placeholder="Your Name" />
          <input type="email" placeholder="Your Email" />
          <textarea placeholder="Your Message"></textarea>
          <button type="submit">Send Message</button>
        </form>
      </div>
    </section>
  );
}

export default Contact;