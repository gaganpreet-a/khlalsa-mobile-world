import logo from "../assets/khalsa-mobile-world-logo.svg";

function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-content">
        <div>
          <a className="brand footer-brand" href="#home" aria-label="Khalsa Mobile World home">
            <img src={logo} alt="Khalsa Mobile World" className="footer-logo" />
          </a>
          <p>Your neighborhood source for mobile technology and dependable support.</p>
        </div>

        <div>
          <h3>Explore</h3>
          <ul>
            <li><a href="#products">Products</a></li>
            <li><a href="#services">Services</a></li>
            <li><a href="#contact">Contact</a></li>
          </ul>
        </div>

        <div>
          <h3>Visit us</h3>
          <ul>
            <li>Brampton, ON</li>
            <li><a href="tel:+14375592513">+1 (437) 559-2513</a></li>
            <li><a href="tel:+14373470053">+1 (437) 347-0053</a></li>
          </ul>
        </div>
      </div>
      <div className="footer-bottom">
        <span>© 2026 Khalsa Mobile World</span>
        <span>All rights reserved.</span>
      </div>
    </footer>
  );
}

export default Footer;
