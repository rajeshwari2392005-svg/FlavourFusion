function Footer() {
  return (
    <footer className="footer">
      <div className="footer-top">

        <div className="footer-about">
          <h2>🍽️ Flavour Fusion</h2>
          <p>
            Discover delicious recipes from around the world and enjoy cooking
            with simple, fresh, and flavorful ingredients.
          </p>
        </div>

        <div className="footer-links">
          <h3>Quick Links</h3>
          <a href="#">Home</a>
          <a href="#">Categories</a>
          <a href="#">Popular</a>
          <a href="#">Contact</a>
        </div>

        <div className="footer-contact">
          <h3>Contact</h3>
          <p>📍 Coimbatore, Tamil Nadu</p>
          <p>📞 +91 98765 43210</p>
          <p>✉️ hello@flavourfusion.com</p>
        </div>

      </div>

      <div className="footer-social">
        <span>📘</span>
        <span>📷</span>
        <span>🐦</span>
        <span>▶️</span>
      </div>

      <hr />

      <p className="copyright">
        © 2026 Flavour Fusion. Made with ❤️ using React.
      </p>
    </footer>
  );
}

export default Footer;