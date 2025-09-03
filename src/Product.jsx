import React from 'react'

function Product(props) {
  return (
    <>
    <h2>Product Details</h2>
    productName:{props.data.productName} <br/>
    price: {props.data.price} <br/>
    inStock: {props.data.inStock ? "Available" : "Out of Stock"} <br/>
    <hr/>
      
    </>
  )
}

export default Product
