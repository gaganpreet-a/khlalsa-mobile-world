import Hero from "../components/Hero";
import ProductCard from "../components/ProductCard";
import { products } from "../data/products";

const services = [
  {
    icon: "🛠️",
    title: "Phone Repairs",
    description: "Screen, battery, charging, and diagnostic repairs performed with care.",
  },
  {
    icon: "🔄",
    title: "Data Transfer",
    description: "Move contacts, photos, and important files to your new device securely.",
  },
  {
    icon: "🧰",
    title: "Accessory Setup",
    description: "Expert advice and installation for cases, chargers, and accessories.",
  },
];

function Home() {
  return (
    <main>
      <Hero />

      <section className="section" id="products">
        <div className="section-heading">
          <p className="eyebrow eyebrow-dark">Featured collection</p>
          <h2>Technology made for everyday life.</h2>
          <p>Choose devices and essentials that match your needs, budget, and lifestyle.</p>
        </div>

        <div className="product-grid">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      <section className="services-section" id="services">
        <div className="section-heading heading-light">
          <p className="eyebrow">More than a store</p>
          <h2>Support you can rely on.</h2>
          <p>From quick fixes to smart setup advice, our team is here to help.</p>
        </div>

        <div className="services-grid">
          {services.map((service) => (
            <article className="service-card" key={service.title}>
              <span className="service-icon" aria-hidden="true">{service.icon}</span>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="cta-section" id="contact">
        <div className="cta-content">
          <p className="eyebrow eyebrow-dark">Let’s help you</p>
          <h2>Find the right device or fix the one you already have.</h2>
          <p>Visit our store or contact us for personalized recommendations and support.</p>
        </div>

        <div className="cta-actions">
          <a className="primary-button" href="tel:+14375592513">Call +1 (437) 559-2513</a>
          <a className="secondary-button dark-button" href="mailto:khalsamobileworld29@gmail.com">
            Email us
          </a>
        </div>
      </section>
    </main>
  );
}

export default Home;
