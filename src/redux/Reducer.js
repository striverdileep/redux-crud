import { CREATE, READ, UPDATE, DELETE } from "./Actions";

const initialState = [];
export const Reducer = (state = initialState, action) => {
  switch (action.type) {
    case CREATE:
        state.push([action.id,action.title,action.status])
        return {
            state
        }
      break;
    case READ:
        return {
            state
        }
      break;
    case UPDATE:
      break;
    case DELETE:
      break;
    default:
      break;
  }
};

