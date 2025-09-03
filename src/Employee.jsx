import React from 'react'

function Employee(props) {
    const { name, department, salary } = props.data;
  return (
    <>
    <h3>Employee Details</h3>
      <p><strong>Name:</strong> {name}</p>
      <p><strong>Department:</strong> {department}</p>
      <p><strong>Salary:</strong> ₹{salary}</p>
      <hr/>
      
    </>
  )
}

export default Employee
