import { store } from "../redux/store";
import { update_task } from "../redux/ActionCreater";

export function HandleUpdate(){
    let task_id=window.prompt("Enter task id to update")
    store.dispatch(update_task(task_id));
}