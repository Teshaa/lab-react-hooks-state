import React from 'react'
import ProductCard from './ProductCard'

// Sample product data (for display purposes only)
export const sampleProducts = [
  { id: 1, name: 'Apple', price: 'Kshs 30', category: 'Fruits', inStock: true },
  { id: 2, name: 'Milk', price: 'Kshs 50', category: 'Dairy', inStock: false },
  { id: 3, name: 'Bread', price: 'Kshs 65', category: 'Bakery', inStock: true },
  { id: 4, name: 'Cheese', price: 'Kshs 250', category: 'Dairy', inStock: false },
  { id: 5, name: 'Banana', price: 'Kshs 15', category: 'Fruits', inStock: true },
  { id: 6, name: 'Eggs', price: 'Kshs 420', category: 'Dairy', inStock: true },
  { id: 7, name: 'Spinach', price: 'Kshs 100', category: 'Vegetables', inStock: true },
  { id: 8, name: 'Cabbage', price: 'Kshs 150', category: 'Vegetables', inStock: true },
  { id: 9, name: 'Beef (per kg)', price: 'Kshs 200', category: 'Meat', inStock: true },
  { id: 10, name: 'Chicken (per kg)', price: 'Kshs 250', category: 'Meat', inStock: true },
  { id: 11, name: 'Cake', price: 'Kshs 105', category: 'Bakery', inStock: true }
]

const ProductList = ({ selectedCategory, onAddToCart }) => {
  // Keep every product if "all" is chosen, otherwise only the matching category
  const filteredProducts =
    selectedCategory === 'all'
      ? sampleProducts
      : sampleProducts.filter((product) => product.category === selectedCategory)

  return (
    <div>
      <h2>Available Products</h2>

      {/* Show a message when the filter leaves no products */}
      {filteredProducts.length === 0 && <p>No products available.</p>}

      {filteredProducts.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
          onAddToCart={onAddToCart}
        />
      ))}
    </div>
  )
}

export default ProductList