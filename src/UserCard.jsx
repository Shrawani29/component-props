import React from 'react'

function UserCard(props) {
  return (
    <>
    <h2>User Details</h2>
    name: {props.data.name} <br/>
    email: {props.data.email} <br/>
    role: {props.data.role} <br/>
    <hr/>
      
    </>
  )
}

export default UserCard
