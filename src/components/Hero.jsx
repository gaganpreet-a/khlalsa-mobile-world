function Hero() {
  return (
    <section className="hero-section" id="home">
      <div className="hero-content">
        <p className="eyebrow">Smart devices. Trusted service.</p>
        <h1>Power your everyday life with better technology.</h1>
        <p className="hero-copy">
          Discover premium smartphones, dependable repair services, and practical
          accessories, all from your local mobile technology specialists.
        </p>

        <div className="hero-actions">
          <a className="primary-button" href="#products">
            Explore products
          </a>
          <a className="secondary-button" href="#services">
            Our services
          </a>
        </div>

        <ul className="hero-highlights" aria-label="Store features">
          <li>New arrivals</li>
          <li>Expert repairs</li>
          <li>Friendly support</li>
        </ul>
      </div>

      <div className="hero-visual" aria-hidden="true">
        <div className="device-card device-card-main">
          <span className="device-notch" />
          <div className="device-screen">
            <span className="screen-badge">New</span>
            <strong>Mobile Experience</strong>
          </div>
        </div>
        <div className="floating-card floating-card-top">
          <span>⭐</span>
          <div>
            <strong>4.9/5</strong>
            <small>Customer care</small>
          </div>
        </div>
        <div className="floating-card floating-card-bottom">
          <span>⚡</span>
          <div>
            <strong>Same-day</strong>
            <small>Repair service</small>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
