import React from 'react'

function Student(props) {
    const { name, rollNo, marks } = props.data;
  const status = marks >= 40 ? "Pass" : "Fail";
  return (
    <>
    <h3>Student Details</h3>
      <p><strong>Name:</strong> {name}</p>
      <p><strong>Roll No:</strong> {rollNo}</p>
      <p><strong>Marks:</strong> {marks}</p>
      <p><strong>Status:</strong> {status}</p>
        <hr/>
      
    </>
  )
}

export default Student
