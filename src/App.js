/* eslint-disable no-unused-vars */
import logo from "./logo.svg";
import "./App.css";
import { Button,ButtonGroup,Stack } from "@mui/material";
import { HandleCreation } from "./components/HandleCreation";
import { HandleRead } from "./components/HandleRead";
import { HandleUpdate } from "./components/HandleUpdate";
import { HandleDelete } from "./components/HandleDelete";
import { Provider } from "react-redux";
import TaskRender from "./components/TaskRender"
import { store } from "./redux/store";
function App() {
  return (
    <div className="App">
      <h1>Welcome to Tasks</h1>
        <ButtonGroup variant="contained" space>
          <Button onClick={HandleCreation}>Create</Button>
          <Button onClick={HandleRead}>Read</Button>
          <Button onClick={HandleUpdate}>Update</Button>
          <Button onClick={HandleDelete}>Delete</Button>
        </ButtonGroup>
      <Provider store={store}>
          <TaskRender>
            
          </TaskRender>
      </Provider>
    </div>
  );
}

export default App;
