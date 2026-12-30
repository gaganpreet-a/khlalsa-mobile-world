import ProductCard from './ProductCard.jsx'
import { products } from '../data/products.js'

export default function Products() {
  return (
    <section className="products" id="products">
      <div className="wrap">
        <div className="intro">
          <h2>Phones and accessories</h2>
          <p>Tell us your budget and how you use your phone, and we will help you pick.</p>
        </div>
        <ul className="price-list">
          {products.map((p) => <ProductCard key={p.name} product={p} />)}
        </ul>
      </div>
    </section>
  )
}
