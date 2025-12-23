import { CREATE, READ, UPDATE, DELETE } from "./Actions";

export function create_task(task_id, task_title, task_status) {
  return {
    type: CREATE,
    info: "Create Action",
    id: task_id,
    title: task_title,
    status: task_status,
  };
}

export function read_task(task_id) {
  return {
    type: READ,
    id: task_id,
    info: "Read Tasks",
  };
}

export function update_task(task_id) {
  return {
    type: UPDATE,
    info: "Update Task",
    id: task_id,
  };
}

export function delete_task(task_id) {
  return {
    type: DELETE,
    info: "Delete Task",
    id: task_id,
  };
}
