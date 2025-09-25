import ShowDate from "./ShowDate";

export default function Header({ reducer, state }) {
  return (
    <div className="flex justify-between items-center align-center h-[40px]">
      <span className="font-bold text-2xl w-1/2">To Do List</span>
      <ShowDate reducer={reducer} state={state} />
    </div>
  );
}
