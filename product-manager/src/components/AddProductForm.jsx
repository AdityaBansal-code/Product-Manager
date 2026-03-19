import { useState } from 'react'

function AddProductForm({ onAddProduct }) {
  const [name, setName] = useState('')
  const [price, setPrice] = useState('')
  const [category, setCategory] = useState('')
  const [error, setError] = useState('')

  const handleAddProduct = () => {
    if (!name.trim() || !price.trim() || !category.trim()) {
      setError('Please complete name, price, and category before adding.')
      return
    }

    if (Number(price) <= 0) {
      setError('Price must be greater than 0.')
      return
    }

    onAddProduct(name.trim(), price.trim(), category)
    setName('')
    setPrice('')
    setCategory('')
    setError('')
  }

  return (
    <div className="card form-card">
      <h2>Add Product</h2>

      {error ? <p className="form-error">{error}</p> : null}

      <div className="form-grid">
        <div className="field-group">
          <label htmlFor="productName">Product Name</label>
          <input
            id="productName"
            type="text"
            placeholder="Enter product name"
            value={name}
            onChange={(event) => {
              setName(event.target.value)
              setError('')
            }}
          />
        </div>

        <div className="field-group">
          <label htmlFor="price">Price</label>
          <input
            id="price"
            type="number"
            min="0"
            placeholder="Enter price"
            value={price}
            onChange={(event) => {
              setPrice(event.target.value)
              setError('')
            }}
          />
        </div>

        <div className="field-group">
          <label htmlFor="category">Category</label>
          <select
            id="category"
            value={category}
            onChange={(event) => {
              setCategory(event.target.value)
              setError('')
            }}
          >
            <option value="">Select category</option>
            <option value="Electronics">Electronics</option>
            <option value="Clothing">Clothing</option>
            <option value="Food">Food</option>
            <option value="Other">Other</option>
          </select>
        </div>
      </div>

      <button type="button" onClick={handleAddProduct}>
        Add Product
      </button>
    </div>
  )
}

export default AddProductForm