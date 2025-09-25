import Header from "../Header";
import Calender from "../Calender";
import Tasks from "../Tasks";

export default function ToDoList({ reducer, state }) {
  return (
    <>
      <div className="bg-[#f5f5f5] w-2/4 mx-auto py-2 px-4 h-full overflow-clip flex flex-col justify-between">
        <Header reducer={reducer} state={state} />
        <Calender reducer={reducer} state={state} />
        <Tasks reducer={reducer} state={state} />
      </div>
    </>
  );
}
