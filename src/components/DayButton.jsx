import { useState } from "react";

export default function DayButton({
  number,
  name,
  isSelected,
  dateObject,
  reducer,
}) {
  function handleClick() {
    reducer({
      type: "set-date",
      payload: { dateObject },
    });
  }

  return (
    <div
      onClick={handleClick}
      className={`flex flex-col w-[90px] h-[90px] rounded-2xl justify-center items-center shrink-0 cursor-pointer transition 
        ${isSelected ? "ring-2 ring-rose-500" : "ring-2 ring-gray-300"}
      `}
    >
      <span className="w-full text-center text-gray-500">{name}</span>
      <span className="w-full text-center text-2xl font-bold">{number}</span>
      {isSelected ? (
        <span className="w-2 h-2 rounded-full bg-red-500"></span>
      ) : (
        ""
      )}
    </div>
  );
}
