import { useEffect, useState } from "react";

import TaskInfo from "./components/main/TaskInfo";
import TaskManager from "./components/main/TaskManager";
import ToDoList from "./components/main/ToDoList";

function App() {
  const [state, setState] = useState(() => {
    const savedState = localStorage.getItem("todo-app-state");
    if (savedState) {
      const parsedState = JSON.parse(savedState);

      return {
        ...parsedState,
        date: new Date(),
        edit: parsedState.edit
          ? {
              ...parsedState.edit,
              date: new Date(parsedState.edit.date),
            }
          : null,
        tasks: parsedState.tasks.map((task) => ({
          ...task,
          date: new Date(task.date),
        })),
      };
    }

    return {
      language: "En",
      date: new Date(),
      mode: "add",
      edit: null,
      tasks: [],
    };
  });

  useEffect(() => {
    localStorage.setItem("todo-app-state", JSON.stringify(state));
  }, [state]);

  function generateId() {
    return Math.floor(
      1000000000000000 + Math.random() * 9000000000000000
    ).toString();
  }

  function reducer(action) {
    switch (action.type) {
      case "add-task":
        setState((prev) => ({
          ...prev,
          tasks: [
            ...prev.tasks,
            {
              ...action.payload,
              date: state.date,
              isPinned: false,
              id: generateId(),
            },
          ],
        }));
        break;

      case "change-language":
        setState((prev) => ({ ...prev, language: action.payload }));
        break;

      case "increase-date":
        setState((prevState) => {
          const newDate = new Date(prevState.date);
          newDate.setMonth(newDate.getMonth() + 1);
          return {
            ...prevState,
            date: newDate,
          };
        });
        break;

      case "decrease-date":
        setState((prevState) => {
          const newDate = new Date(prevState.date);
          newDate.setMonth(newDate.getMonth() - 1);
          return {
            ...prevState,
            date: newDate,
          };
        });
        break;

      case "set-date":
        console.log(action.payload.dateObject.getDate());
        setState((prevState) => ({
          ...prevState,
          date: new Date(
            action.payload.dateObject.getFullYear(),
            action.payload.dateObject.getMonth(),
            action.payload.dateObject.getDate()
          ),
        }));
        break;

      case "reset-date":
        setState((prevState) => ({
          ...prevState,
          date: new Date(),
        }));
        break;

      case "pin-task":
        setState((prev) => ({
          ...prev,
          tasks: prev.tasks.map((task) =>
            task.id === action.payload.id
              ? { ...task, isPinned: action.payload.pinned }
              : task
          ),
        }));
        break;

      case "delete-task":
        setState((prev) => ({
          ...prev,
          tasks: prev.tasks.filter((task) => task.id !== action.payload.id),
        }));
        break;

      case "done-task":
        setState((prev) => ({
          ...prev,
          tasks: prev.tasks.map((task) =>
            task.id === action.payload.id
              ? { ...task, isDone: action.payload.isDone }
              : task
          ),
        }));
        break;

      case "edit-mode-task":
        const edit = state.tasks.filter(
          (task) => task.id === action.payload.id
        )[0];

        setState((prevState) => ({
          ...prevState,
          mode: "edit",
          edit: edit,
        }));

        break;

      case "edit-task":
        setState((prev) => ({
          ...prev,
          mode: "add",
          edit: null,
          tasks: prev.tasks.map((task) =>
            task.id === action.payload.id
              ? { ...action.payload }
              : task
          ),
        }));
        break;

      case "cancle-edit":
        setState((prevState) => ({
          ...prevState,
          mode: "add",
          edit: null,
        }));
        break;
      default:
        setState(state);
    }
  }

  return (
    <div className="bg-[#d7d9e5] p-2 h-screen w-full flex overflow-clip">
      <TaskManager reducer={reducer} state={state} />
      <ToDoList reducer={reducer} state={state} />
      <TaskInfo reducer={reducer} state={state} />
    </div>
  );
}

export default App;
