import { useEffect, useState } from "react";

import Checkbox from "@mui/material/Checkbox";
import FormControl from "@mui/material/FormControl";
import FormControlLabel from "@mui/material/FormControlLabel";
import InputLabel from "@mui/material/InputLabel";
import MenuItem from "@mui/material/MenuItem";
import Select from "@mui/material/Select";

import { MdOutlineAddTask } from "react-icons/md";

export default function AddNew({ reducer, state }) {
  const [accessBtn, setAccessBtn] = useState(false);

  const [task, setTask] = useState({
    title: "",
    description: "",
    level: "",
    isDone: false,
  });

  function addTask() {
    if (accessBtn) {
      reducer({
        type: "add-task",
        payload: task,
      });
      resetTask();
    }
  }

  function resetTask() {
    setTask({
      title: "",
      description: "",
      level: "",
      isDone: false,
    });
  }

  useEffect(() => {
    if (task.title && task.description && task.level) {
      setAccessBtn(true);
    } else {
      setAccessBtn(false);
    }
  }, [task]);

  return (
    <div className="w-full flex flex-col gap-2 ">
      <div className="flex items-center gap-2">
        <span>
          <MdOutlineAddTask size={19} />
        </span>
        <span className="font-semibold">Add New Task</span>
      </div>
      <div className="w-full flex flex-col gap-4 theme-shadow p-4 rounded-lg">
        <input
          value={task?.title}
          onChange={(e) => {
            setTask({ ...task, title: e.target.value });
          }}
          type="text"
          name="title"
          placeholder="Title..."
          className="w-full bg-gray-100 rounded-md py-1.5 px-2 outline-none"
        />
        <textarea
          value={task?.description}
          onChange={(e) => {
            setTask({ ...task, description: e.target.value });
          }}
          name="description"
          className="w-full  bg-gray-100 rounded-md py-1.5 px-2 resize-none outline-none"
          rows="5"
          placeholder="Description..."
        />
        <div className="w-full flex items-center gap-2">
          <div className="w-1/2">
            <FormControl size={"small"} className="w-full">
              <InputLabel id="importance-label">Important</InputLabel>
              <Select
                labelId="importance-label"
                id="importance-select"
                value={task?.level}
                label="Important"
                onChange={(e) => {
                  setTask({ ...task, level: e.target.value });
                }}
                MenuProps={{ keepMounted: true }}
              >
                <MenuItem value="high">High</MenuItem>
                <MenuItem value="medium">Medium</MenuItem>
                <MenuItem value="low">Low</MenuItem>
              </Select>
            </FormControl>
          </div>
          <div className="w-1/2 flex items-center justify-center">
            <FormControlLabel
              control={
                <Checkbox
                  checked={task?.isDone}
                  onChange={(e) => {
                    setTask({ ...task, isDone: e.target.checked });
                  }}
                  color="success"
                />
              }
              label="passed"
            />
          </div>
        </div>
        <div className="w-full flex items-center gap-4">
          <button
            className={
              accessBtn
                ? "bg-green-500 p-2 rounded-md text-white cursor-pointer w-1/2"
                : "bg-green-200 p-2 rounded-md text-white cursor-pointer w-1/2"
            }
            onClick={addTask}
          >
            Add
          </button>
          <button
            className="p-2 rounded-md text-red-500 cursor-pointer w-1/2 ring ring-red-500"
            onClick={resetTask}
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
}
