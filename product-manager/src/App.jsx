import { useMemo, useState } from 'react'
import Header from './components/Header'
import AddProductForm from './components/AddProductForm'
import ProductList from './components/ProductList'
import './App.css'

const initialProducts = [
  { id: 1, name: 'Laptop', price: 79999, category: 'Electronics' },
  { id: 2, name: 'T-Shirt', price: 999, category: 'Clothing' },
  { id: 3, name: 'Pasta', price: 199, category: 'Food' },
  { id: 4, name: 'Headphones', price: 2499, category: 'Electronics' },
  { id: 5, name: 'Notebook', price: 149, category: 'Other' },
  { id: 6, name: 'Sneakers', price: 3299, category: 'Clothing' },
  { id: 7, name: 'Coffee Beans', price: 599, category: 'Food' },
  { id: 8, name: 'Desk Lamp', price: 1799, category: 'Electronics' },
]

const currencyFormatter = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  maximumFractionDigits: 2,
})

function App() {
  const [products, setProducts] = useState(initialProducts)

  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [sortBy, setSortBy] = useState('newest')

  const addProduct = (name, price, category) => {
    const newProduct = {
      id: Date.now(),
      name,
      price: Number(price),
      category,
    }

    setProducts((prevProducts) => [...prevProducts, newProduct])
  }

  const removeProduct = (id) => {
    setProducts((prevProducts) => prevProducts.filter((product) => product.id !== id))
  }

  const filteredProducts = useMemo(() => {
    const normalizedQuery = searchQuery.trim().toLowerCase()

    const result = products.filter((product) => {
      const matchesName = product.name.toLowerCase().includes(normalizedQuery)
      const matchesCategory =
        selectedCategory === 'All' || product.category === selectedCategory

      return matchesName && matchesCategory
    })

    if (sortBy === 'name-asc') {
      result.sort((a, b) => a.name.localeCompare(b.name))
    } else if (sortBy === 'price-asc') {
      result.sort((a, b) => a.price - b.price)
    } else if (sortBy === 'price-desc') {
      result.sort((a, b) => b.price - a.price)
    } else {
      result.sort((a, b) => b.id - a.id)
    }

    return result
  }, [products, searchQuery, selectedCategory, sortBy])

  const summary = useMemo(() => {
    const totalValue = filteredProducts.reduce((total, product) => total + product.price, 0)

    return {
      totalProducts: products.length,
      visibleProducts: filteredProducts.length,
      totalValue,
      averagePrice:
        filteredProducts.length > 0 ? totalValue / filteredProducts.length : 0,
    }
  }, [products.length, filteredProducts])

  const hasActiveFilters = searchQuery.trim() !== '' || selectedCategory !== 'All'

  const resetFilters = () => {
    setSearchQuery('')
    setSelectedCategory('All')
    setSortBy('newest')
  }

  const restoreSampleProducts = () => {
    setProducts(initialProducts)
    resetFilters()
  }

  return (
    <div className="app">
      <Header />

      <main className="main-content">
        <section className="stats-grid" aria-label="Product Summary">
          <article className="card stat-card">
            <p>Total Products</p>
            <strong>{summary.totalProducts}</strong>
          </article>
          <article className="card stat-card">
            <p>Showing</p>
            <strong>{summary.visibleProducts}</strong>
          </article>
          <article className="card stat-card">
            <p>Total Value</p>
            <strong>{currencyFormatter.format(summary.totalValue)}</strong>
          </article>
          <article className="card stat-card">
            <p>Average Price</p>
            <strong>{currencyFormatter.format(summary.averagePrice)}</strong>
          </article>
        </section>

        <section className="controls" aria-label="Product Controls">
          <AddProductForm onAddProduct={addProduct} />

          <div className="card filter-panel">
            <h2>Find Products</h2>

            <div className="filter-grid">
              <div className="field-group">
                <label htmlFor="search">Search Product</label>
                <input
                  id="search"
                  type="text"
                  placeholder="Search by name"
                  value={searchQuery}
                  onChange={(event) => setSearchQuery(event.target.value)}
                />
              </div>

              <div className="field-group">
                <label htmlFor="categoryFilter">Filter by Category</label>
                <select
                  id="categoryFilter"
                  value={selectedCategory}
                  onChange={(event) => setSelectedCategory(event.target.value)}
                >
                  <option value="All">All</option>
                  <option value="Electronics">Electronics</option>
                  <option value="Clothing">Clothing</option>
                  <option value="Food">Food</option>
                  <option value="Other">Other</option>
                </select>
              </div>

              <div className="field-group">
                <label htmlFor="sortBy">Sort Products</label>
                <select
                  id="sortBy"
                  value={sortBy}
                  onChange={(event) => setSortBy(event.target.value)}
                >
                  <option value="newest">Newest First</option>
                  <option value="name-asc">Name (A-Z)</option>
                  <option value="price-asc">Price (Low to High)</option>
                  <option value="price-desc">Price (High to Low)</option>
                </select>
              </div>
            </div>

            <div className="filter-actions">
              <button type="button" onClick={resetFilters} disabled={!hasActiveFilters}>
                Reset Filters
              </button>

              <button
                type="button"
                className="button-outline"
                onClick={restoreSampleProducts}
              >
                Restore Samples
              </button>
            </div>
          </div>
        </section>

        <section className="list-section" aria-label="Product List">
          <div className="list-heading">
            <h2>Product List</h2>
            <p>{summary.visibleProducts} item(s) visible</p>
          </div>
          <ProductList products={filteredProducts} onDelete={removeProduct} />
        </section>
      </main>
    </div>
  )
}

export default App
