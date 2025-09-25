import { TiPinOutline, TiPin } from "react-icons/ti";
import { FaCheck } from "react-icons/fa";
import { MdOutlineDelete } from "react-icons/md";
import { MdEdit } from "react-icons/md";
import { TiDeleteOutline } from "react-icons/ti";

export default function Task({
  number,
  id,
  title,
  description,
  level,
  isDone,
  date,
  isPinned,
  reducer,
}) {
  function handleEdit() {
    reducer({
      type: "edit-mode-task",
      payload: {
        id: id,
      },
    });
  }

  function handlePin() {
    reducer({
      type: "pin-task",
      payload: {
        id: id,
        pinned: isPinned ? false : true,
      },
    });
  }

  function handleDone() {
    reducer({
      type: "done-task",
      payload: {
        id: id,
        isDone: isDone ? false : true,
      },
    });
  }

  function handleDelete() {
    reducer({
      type: "delete-task",
      payload: {
        id: id,
      },
    });
  }

  switch (level) {
    case "low":
      return (
        <div className="w-full h-[200px] flex">
          <div className="line w-2 h-full ring ring-blue-500 bg-blue-500"></div>
          <div
            className={
              isDone
                ? "w-full flex flex-col justify-between p-4 bg-blue-100 transition-all duration-500 rounded-r-2xl overflow-clip"
                : "w-full flex flex-col justify-between p-4 transition-all duration-500 rounded-r-2xl overflow-clip"
            }
          >
            <div className="flex justify-between items-center">
              <div className="">
                <span className="font-bold text-2xl">{title}</span>
              </div>
              <button onClick={handlePin} className="cursor-pointer">
                {isPinned ? <TiPin size={22} /> : <TiPinOutline size={22} />}
              </button>
            </div>
            <div className="w-full pl-4 grow mt-2">
              <p className="text-gray-600 text-lg break-normal">
                {description}
              </p>
            </div>
            <div className="w-full flex items-center justify-end gap-2">
              <button onClick={handleEdit} className="cursor-pointer">
                <MdEdit size={20} />
              </button>
              <button onClick={handleDelete} className="cursor-pointer">
                <MdOutlineDelete size={22} />
              </button>
              <button onClick={handleDone} className="cursor-pointer">
                {isDone ? (
                  <TiDeleteOutline className="text-rose-900" size={24} />
                ) : (
                  <FaCheck size={17} className="text-emerald-900" />
                )}
              </button>
            </div>
          </div>
        </div>
      );
      break;
    case "medium":
      return (
        <div className="w-full h-[200px] flex">
          <div className="line w-2 h-full ring ring-amber-500 bg-amber-500"></div>
          <div
            className={
              isDone
                ? "w-full flex flex-col justify-between p-4 bg-amber-100 transition-all duration-500 rounded-r-2xl overflow-clip"
                : "w-full flex flex-col justify-between p-4 transition-all duration-500 rounded-r-2xl overflow-clip"
            }
          >
            <div className="flex justify-between items-center">
              <div className="">
                <span className="font-bold text-2xl">{title}</span>
              </div>
              <button onClick={handlePin} className="cursor-pointer">
                {isPinned ? <TiPin size={22} /> : <TiPinOutline size={22} />}
              </button>
            </div>
            <div className="w-full pl-4 grow mt-2">
              <p className="text-gray-600 text-lg break-normal">
                {description}
              </p>
            </div>
            <div className="w-full flex items-center justify-end gap-2">
              <button onClick={handleEdit} className="cursor-pointer">
                <MdEdit size={20} />
              </button>
              <button onClick={handleDelete} className="cursor-pointer">
                <MdOutlineDelete size={22} />
              </button>
              <button onClick={handleDone} className="cursor-pointer">
                {isDone ? (
                  <TiDeleteOutline className="text-rose-900" size={24} />
                ) : (
                  <FaCheck size={17} className="text-emerald-900" />
                )}
              </button>
            </div>
          </div>
        </div>
      );
      break;
    case "high":
      return (
        <div className="w-full h-[200px] flex">
          <div className="line w-2 h-full ring ring-rose-500 bg-rose-500"></div>
          <div
            className={
              isDone
                ? "w-full flex flex-col justify-between p-4 bg-rose-100 transition-all duration-500 rounded-r-2xl overflow-clip"
                : "w-full flex flex-col justify-between p-4 transition-all duration-500 rounded-r-2xl overflow-clip"
            }
          >
            <div className="flex justify-between items-center">
              <div className="">
                <span className="font-bold text-2xl">{title}</span>
              </div>
              <button onClick={handlePin} className="cursor-pointer">
                {isPinned ? <TiPin size={22} /> : <TiPinOutline size={22} />}
              </button>
            </div>
            <div className="w-full pl-4 grow mt-2">
              <p className="text-gray-600 text-lg break-normal">
                {description}
              </p>
            </div>
            <div className="w-full flex items-center justify-end gap-2">
              <button onClick={handleEdit} className="cursor-pointer">
                <MdEdit size={20} />
              </button>
              <button onClick={handleDelete} className="cursor-pointer">
                <MdOutlineDelete size={22} />
              </button>
              <button onClick={handleDone} className="cursor-pointer">
                {isDone ? (
                  <TiDeleteOutline className="text-rose-900" size={24} />
                ) : (
                  <FaCheck size={17} className="text-emerald-900" />
                )}
              </button>
            </div>
          </div>
        </div>
      );
      break;
  }
}
