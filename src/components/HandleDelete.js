import { store } from "../redux/store";
import { delete_task } from "../redux/ActionCreater";

export function HandleDelete(){
    let task_id=window.prompt("Enter task id");
    store.dispatch(delete_task(task_id))
}