import Product from './Product'

function ProductList({ products, onDelete }) {
  if (products.length === 0) {
    return (
      <div className="card empty-state">
        <p>No products available. Add one above.</p>
      </div>
    )
  }

  return (
    <div className="product-list">
      {products.map((product) => (
        <Product
          key={product.id}
          id={product.id}
          name={product.name}
          price={product.price}
          category={product.category}
          onDelete={onDelete}
        />
      ))}
    </div>
  )
}

export default ProductList