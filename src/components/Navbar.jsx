import logo from "../assets/khalsa-mobile-world-logo.svg";

function Navbar() {
  const links = [
    { label: "Home", href: "#home" },
    { label: "Products", href: "#products" },
    { label: "Services", href: "#services" },
    { label: "Contact", href: "#contact" },
  ];

  return (
    <header className="site-header">
      <nav className="main-nav" aria-label="Main navigation">
        <a className="brand" href="#home" aria-label="Khalsa Mobile World home">
          <img src={logo} alt="Khalsa Mobile World" className="brand-logo" />
        </a>

        <div className="nav-links">
          {links.map((link) => (
            <a key={link.label} href={link.href}>
              {link.label}
            </a>
          ))}
        </div>

        <a className="nav-button" href="#contact">
          Get in touch
        </a>
      </nav>
    </header>
  );
}

export default Navbar;
