import React, { useState } from "react";

function TaskCreator() {
  const [id, setId] = useState(0);
  return (
    <div>
      <button
        onClick={() => {
          
        }}
      >
        Create
      </button>
      <button>Read</button>
      <button>Update</button>
      <button>Delete</button>
    </div>
  );
}

export default TaskCreator;
