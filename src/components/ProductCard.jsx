export default function ProductCard({ product }) {
  return (
    <li>
      <h3>{product.name}</h3>
      <p>{product.text}</p>
      <p className="price"><small>From</small> {product.price}</p>
      <a href="#contact" aria-label={`Ask about ${product.name}`}>Ask about it</a>
    </li>
  )
}
