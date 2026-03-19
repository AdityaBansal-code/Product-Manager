# Product Management System - Documentation Report

## 1. Project Overview

This project is a Single Page Application (SPA) built using React and Vite.

Purpose:
- Manage products in a simple interface
- Add and delete products instantly
- Search, filter, and sort products in real time
- Show live summary statistics for visible data

Design constraints implemented:
- Plain CSS only
- Black and white visual theme
- Responsive layout for desktop and mobile
- No Redux, no external UI libraries, no React Router

---

## 2. Technology Stack

- React (functional components + hooks)
- Vite (development server and build tool)
- Plain CSS

---

## 3. Folder Structure

```text
src/
	components/
		Header.jsx
		Product.jsx
		ProductList.jsx
		AddProductForm.jsx
	App.jsx
	App.css
	index.css
```

---

## 4. Component Documentation

### 4.1 Header
File: `src/components/Header.jsx`

Responsibility:
- Displays the title bar: "Product Management System"
- Provides a top visual anchor for the app

Props:
- None

State:
- None

---

### 4.2 AddProductForm
File: `src/components/AddProductForm.jsx`

Responsibility:
- Collects product input fields
- Validates data before submission
- Sends new product data to the parent (`App`)

Local state (`useState`):
- `name` (string): product name input
- `price` (string): product price input
- `category` (string): selected category
- `error` (string): validation message shown to user

Validation rules:
- Name, price, and category are required
- Price must be greater than 0

Behavior:
- Calls `onAddProduct(name, price, category)` when valid
- Clears form fields and error after successful add

Props:
- `onAddProduct` (function): callback from `App` to append new product

---

### 4.3 Product
File: `src/components/Product.jsx`

Responsibility:
- Renders one product card
- Displays name, formatted price, and category
- Handles delete action for the specific product

Props:
- `id` (number): product identifier
- `name` (string): product name
- `price` (number): product price
- `category` (string): product category
- `onDelete` (function): callback to remove product by id

State:
- None

Behavior:
- Delete button triggers `onDelete(id)`

---

### 4.4 ProductList
File: `src/components/ProductList.jsx`

Responsibility:
- Receives product array and renders a list of `Product` components
- Shows empty-state message when no products are available

Props:
- `products` (array): products to display
- `onDelete` (function): delete handler passed to each `Product`

State:
- None

Behavior:
- Uses `.map()` to render each item
- If array is empty, shows: "No products available. Add one above."

---

### 4.5 App (Root Component)
File: `src/App.jsx`

Responsibility:
- Central source of truth for app data
- Defines state, core logic, filters, sorting, and summary metrics
- Passes data and handlers to child components via props

State (`useState`):
- `products` (array): main data store for all products
- `searchQuery` (string): real-time text filter
- `selectedCategory` (string): category filter (`All` + specific categories)
- `sortBy` (string): selected sort option

Derived data (`useMemo`):
- `filteredProducts`: search + category + sorting output list
- `summary`: total products, visible products, total value, average price

Key functions:
- `addProduct(name, price, category)`
	- Creates product with `Date.now()` id
	- Converts price to number
	- Appends to state array
- `removeProduct(id)`
	- Removes product by filtering state array
- `resetFilters()`
	- Clears search and category, resets sort to newest
- `restoreSampleProducts()`
	- Restores initial sample dataset and resets filters

---

## 5. State and Props Flow

### 5.1 Top-Down Data Flow

1. `App` owns all main data and logic.
2. `App` passes functions and data down as props.
3. Child components trigger callbacks to request updates.
4. `App` updates state; React re-renders affected UI.

### 5.2 Parent -> Child Props

- `App` -> `AddProductForm`
	- `onAddProduct`

- `App` -> `ProductList`
	- `products` (already filtered and sorted)
	- `onDelete`

- `ProductList` -> `Product`
	- `id`, `name`, `price`, `category`, `onDelete`

### 5.3 Child -> Parent Events

- `AddProductForm` calls `onAddProduct(...)`
- `Product` calls `onDelete(id)`

---

## 6. Feature Checklist

Mandatory assignment features:
- Add product with controlled form
- Delete product instantly
- Empty state message
- Search by product name in real time
- Category filter with required options

Additional enhancements included:
- Extra sample products for richer demo
- Sorting options (newest, name, price low/high)
- Summary cards (counts and pricing metrics)
- Reset Filters and Restore Samples controls
- Better validation messages in form

---

## 7. Styling Notes

Files:
- `src/App.css`
- `src/index.css`

Implemented style rules:
- Black and white primary palette
- Neutral borders (`#000`, `#ccc`)
- White cards with 1px black border
- Black buttons with white text
- Minimal border radius
- Responsive grid/flex placements for mobile and desktop

---

## 8. How to Run

```bash
npm install
npm run dev
```

Production build:

```bash
npm run build
```

---

## 9. Conclusion

The application fulfills the core assignment requirements and extends them with practical, lightweight improvements that remain within project constraints. The architecture is intentionally simple: state is centralized in `App`, behavior is passed via props, and presentational/interaction logic is split cleanly into reusable components.
