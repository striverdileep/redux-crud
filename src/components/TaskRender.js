import React from "react";
import { connect } from "react-redux";
import Task from "./Task";
import { store } from "../redux/store";

function TaskRender({ tasks }) {
  return (
    <div>
      {tasks.length !== 0 ? (
        tasks.map((task) => (
          <Task
            key={task.id}
            id={task.id}
            title={task.title}
            status={task.status}
          />
        ))
      ) : (
        <h3>Zero Tasks</h3>
      )}
    </div>
  );
}

const mapStateToProps = (state) => {
  return {
    tasks: state,
  };
};

export default connect(mapStateToProps)(TaskRender);
