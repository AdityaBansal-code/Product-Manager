function Product({ id, name, price, category, onDelete }) {
  const formattedPrice = new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 2,
  }).format(price)

  return (
    <article className="card product-card">
      <div className="product-meta">
        <h3>{name}</h3>
        <p className="product-price">{formattedPrice}</p>
        <p className="product-category">Category: {category}</p>
      </div>

      <button type="button" onClick={() => onDelete(id)}>
        Delete
      </button>
    </article>
  )
}

export default Product