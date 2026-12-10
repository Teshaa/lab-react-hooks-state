import React from 'react'

const Cart = ({ cart, onRemove }) => {
  // Start the total at 0, then add the price of each item in the cart
  let totalAmount = 0

  for (const item of cart) {
    // A price like 'Kshs 200' becomes '200', then the number 200
    const priceNumber = Number(item.price.replace('Kshs ', ''))
    totalAmount = totalAmount + priceNumber
  }

  return (
    <div>
      <h2>Shopping Cart</h2>
      <ul>
        {cart.map((item, index) => (
          <li key={index}>
            <span>{item.name} is in your cart.</span>
            <button onClick={() => onRemove(index)}>Remove</button>
          </li>
        ))}
      </ul>
      <p>Total items: {cart.length}</p>
      <p>Total amount: Kshs {totalAmount}</p>
    </div>
  )
}

export default Cart