function ProductCard({ product }) {
  return (
    <article className="product-card">
      <div className="product-image" aria-hidden="true">
        <span>{product.icon}</span>
      </div>
      <div className="product-details">
        <p className="product-category">{product.category}</p>
        <h3>{product.name}</h3>
        <p>{product.description}</p>
        <div className="product-meta">
          <strong>{product.price}</strong>
          <button type="button">View details</button>
        </div>
      </div>
    </article>
  );
}

export default ProductCard;
