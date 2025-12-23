import { store } from "../redux/store";
import { read_task } from "../redux/ActionCreater";

export function HandleRead() {
  let task_id = window.prompt("Enter task id to Read");
  store.dispatch(read_task(task_id));
}
