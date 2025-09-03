import React from 'react'

function Course(props) {
    const { courseName, modules } = props.data;
  return (
    <>
        <h3>Course: {courseName}</h3>
      <ul>
        {modules.map((mod, idx) => (
          <li key={idx}>{mod}</li>
        ))}
      </ul>
      <hr/>
    </>
  )
}

export default Course
