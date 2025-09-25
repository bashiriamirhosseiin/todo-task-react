import { useEffect, useState } from "react";
import Task from "./Task";

export default function Tasks({ reducer, state }) {
  const [showTasks, setShowTasks] = useState([]);

  useEffect(() => {
    const compareAppDate = new Date(
      state.date.getFullYear(),
      state.date.getMonth(),
      state.date.getDate()
    );
    setShowTasks(
      state.tasks.filter((task) => {
        const compareTaskDate = new Date(
          task.date.getFullYear(),
          task.date.getMonth(),
          task.date.getDate()
        );
        return +compareAppDate === +compareTaskDate;
      })
    );
  }, [state]);

  return (
    <div className="w-full grow overflow-y-auto overflow-x-clip bg-white theme-shadow rounded-2xl mt-3 py-6 px-6 flex flex-col gap-4">
      {showTasks.map((task, index) => (
        <Task
          key={index}
          number={index + 1}
          id={task.id}
          title={task.title}
          description={task.description}
          level={task.level}
          isDone={task.isDone}
          date={task.date}
          isPinned={task.isPinned}
          reducer={reducer}
        />
      ))}
    </div>
  );
}
