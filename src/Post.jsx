import React from 'react'

function Post(props) {
     const { title, author, content } = props.data;
  return (
    <>
      <h3>{title}</h3>
      <p><strong>Author:</strong> {author}</p>
      <p>{content}</p>
        <hr/>
    </>
  )
}

export default Post
