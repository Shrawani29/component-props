import React from 'react'

function Movie(props) {
    const { title, director } = props.data;
  return (
    <>
    <h3>Movie Title: {title}</h3>
      <p><strong>Director Name:</strong> {director.name}</p>
      <p><strong>Director Age:</strong> {director.age}</p>
      <hr/>
      
    </>
  )
}

export default Movie
