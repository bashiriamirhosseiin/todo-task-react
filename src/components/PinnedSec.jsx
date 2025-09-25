import { TiPin } from "react-icons/ti";
import PinnedtBox from "./PinnedBox";

import { useEffect, useState } from "react";

export default function PinnedSec({ reducer, state }) {
  const [pinnedTasks, setPinnedTasks] = useState([]);

  useEffect(() => {
    const compareAppDate = new Date(
      state.date.getFullYear(),
      state.date.getMonth(),
      state.date.getDate()
    );
    setPinnedTasks(
      state.tasks.filter((task) => {
        const compareTaskDate = new Date(
          task.date.getFullYear(),
          task.date.getMonth(),
          task.date.getDate()
        );
        return +compareAppDate === +compareTaskDate && task.isPinned;
      })
    );
  }, [state]);

  return (
    <div className="w-full flex flex-col gap-3.5">
      <div className="flex items-center gap-2">
        <span>
          <TiPin size={22} />
        </span>
        <span className="font-semibold">Pinned Task</span>
      </div>
      <div className="w-full h-[180px] p-2.5 flex flex-col gap-2.5 overflow-hidden overflow-y-scroll bg-[#f5f5f5] rounded-xl">
        {pinnedTasks.map((task, index) => (
          <PinnedtBox 
            key={index} 
            id={task.id}
            title={task.title} 
            isPinned={task.isPinned}
            reducer={reducer}
            />
        ))}
      </div>
    </div>
  );
}
