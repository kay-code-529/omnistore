function ProductCard({ product }) {
  return (
    <div className="product-card">
       {product.onSale && <span className="sale-badge">On Sale</span>}
      <img
        className="product-image"
        src={product.image}
        alt={product.title}
      />
      <div className="product-info">
        <span className="product-category">{product.category}</span>
        <h3 className="product-title">{product.title}</h3>
        <p className="product-price">
  {product.price.toLocaleString('en-IN', { style: 'currency', currency: 'INR' })}</p>
      </div>
    </div>
  );
}

export default ProductCard;