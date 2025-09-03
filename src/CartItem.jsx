import React from 'react'

function CartItem(props) {
    const { item, quantity, price } = props.data;
  const total = quantity * price;
  return (
    <>
       <h3>Cart Item</h3>
      <p><strong>Product:</strong> {item}</p>
      <p><strong>Quantity:</strong> {quantity}</p>
      <p><strong>Price:</strong> ₹{price}</p>
      <p><strong>Total Cost:</strong> ₹{total}</p>
      <hr/>
    </>
  )
}

export default CartItem
