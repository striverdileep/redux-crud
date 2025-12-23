import React from 'react'

function Task({id,title,status}) {
  return (
    <div>
      <h2>{id}</h2>
      <h3>{title}</h3>
      <h4>Task - {status}</h4>
    </div>
  )
}

export default Task
