import { store } from "../redux/store";
import { create_task } from "../redux/ActionCreater";

export function HandleCreation() {
  let id = window.prompt("Enter Taks Id");
  let title = window.prompt("Enter Title");
  let status = window.prompt("Enter status of the task");
  store.dispatch(create_task(id,title,status));
  window.alert(`Task with ${id} is created`)
}
