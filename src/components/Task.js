import React from 'react'
import { connect } from 'react-redux'
function Task(props) {
  return (
    <div>
      <h2>{props.id}</h2>
      <h3>{props.title}</h3>
      <h4>Task - {props.status}</h4>
    </div>
  );
}


export default Task
