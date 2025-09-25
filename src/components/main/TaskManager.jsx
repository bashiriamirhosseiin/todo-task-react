import { GoTasklist } from "react-icons/go";

import ImportantSec from "../ImportantSec";
import AddNew from "../AddNew";
import EditTask from "../EditTask";

export default function TaskManager({ reducer, state }) {
  return (
    <div className="w-1/4 h-full rounded-l-2xl bg-white shadow-md p-4 flex flex-col justify-between items-center overflow-clip">
      <div className="flex items-center gap-2 mb-2">
        <span>
          <GoTasklist size={25} />
        </span>
        <span className="font-bold text-lg">Manage Your Task</span>
      </div>
      <ImportantSec reducer={reducer} state={state} />
      {state.mode == "edit" ? (
        <EditTask reducer={reducer} state={state} />
      ) : (
        <AddNew reducer={reducer} state={state} />
      )}
    </div>
  );
}
