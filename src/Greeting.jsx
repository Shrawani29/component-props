import React from 'react'

function Greeting(props) {
  return (
    <>
      <h2>Hello, {props.data.name}</h2>
      <p>Welcome to the site.</p>
      <hr/>
    </>
  )
}

export default Greeting
