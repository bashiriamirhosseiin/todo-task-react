import { useEffect, useState } from "react";

import ImportantBox from "./ImportantBox";

import { MdOutlineNotificationImportant } from "react-icons/md";

export default function ImportantSec({ reducer, state }) {
  const [importantTasks, setImportantTasks] = useState([]);

  useEffect(() => {
    const compareAppDate = new Date(
      state.date.getFullYear(),
      state.date.getMonth(),
      state.date.getDate()
    );
    setImportantTasks(
      state.tasks.filter((task) => {
        const compareTaskDate = new Date(
          task.date.getFullYear(),
          task.date.getMonth(),
          task.date.getDate()
        );
        return +compareAppDate === +compareTaskDate && task.level == "high";
      })
    );
  }, [state]);

  return (
    <div className="w-full flex flex-col gap-1 mb-1">
      <div className="flex items-center gap-1">
        <span>
          <MdOutlineNotificationImportant size={22} />
        </span>
        <span className="font-semibold">Important Tasks</span>
      </div>
      <div className="w-full h-[150px] p-1.5 flex flex-col gap-2.5 overflow-hidden overflow-y-scroll">
        {importantTasks.map((task, index) => (
          <ImportantBox key={index} title={task.title} />
        ))}
      </div>
    </div>
  );
}
