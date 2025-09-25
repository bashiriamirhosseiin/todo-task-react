import { TiPinOutline, TiPin } from "react-icons/ti";

export default function PinnedtBox({ id, title, isPinned, reducer}) {
  
    function handlePin() {
    reducer({
      type: "pin-task",
      payload: {
        id: id,
        pinned: isPinned ? false : true,
      },
    });
  }

  return (
    <div className="shrink-0 w-full h-10 px-4 theme-shadow rounded-md flex justify-between items-center bg-white">
      <span>{title}</span>
      <span onClick={handlePin} className="cursor-pointer">
        {isPinned ? <TiPin size={20} /> : <TiPinOutline size={20} />}
      </span>
    </div>
  );
}
