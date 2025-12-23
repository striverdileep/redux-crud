import { CREATE, READ, UPDATE, DELETE } from "./Actions";

const initialState = [];

export const Reducer = (state = initialState, action) => {
  switch (action.type) {
    case CREATE:
      return [
        ...state,
        {
          id: action.id,
          title: action.title,
          status: action.status,
        },
      ];

    case READ:
      return state;

    case UPDATE:
      return state.map((task) =>
        task.id === action.id ? { ...task, status: "Completed" } : task
      );

    case DELETE:
      return state.filter((task) => task.id !== action.id);

    default:
      return state;
  }
};
