import Switch from "@mui/material/Switch";

import { GoGoal } from "react-icons/go";
import { BsInfo } from "react-icons/bs";

import Goal from "../Goal";
import Timer from "../Timer";
import PinnedSec from "../PinnedSec";

export default function TaskInfo({ reducer, state }) {
  
  const handleLangChange = (e) => {
    reducer({
      type: "change-language",
      payload: e.target.checked ? "Fa" : "En",
    });
  };

  return (
    <div className="w-1/4 h-full rounded-r-2xl bg-white shadow-md p-4 flex flex-col justify-between items-center">
      <div className="w-full flex items-center justify-between flex-row-reverse">
        <Switch
          className={"w-5/12"}
          checked={state.language == "Fa"}
          onChange={(e) => {
            handleLangChange(e);
          }}
          inputProps={{ "aria-label": "language switch" }}
          sx={{
            width: 60,
            height: 30,
            padding: 0,
            "& .MuiSwitch-switchBase": {
              padding: 0,
              margin: 0,
              transitionDuration: "300ms",
              "&.Mui-checked": {
                transform: "translateX(30px)",
                "& .MuiSwitch-thumb:before": {
                  content: '"FA"',
                },
                "& + .MuiSwitch-track": {
                  backgroundColor: "#d1d5db !important",
                  opacity: 1,
                },
              },
            },
            "& .MuiSwitch-thumb": {
              boxSizing: "border-box",
              width: 30,
              height: 30,
              borderRadius: 1,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 12,
              fontWeight: "bold",
              color: "white",
              backgroundColor: "#4ade80",
              "&:before": {
                content: '"EN"',
              },
            },
            "& .MuiSwitch-track": {
              borderRadius: 1,
              backgroundColor: "#d1d5db",
              opacity: 1,
            },
          }}
        />
        <div className="flex items-center gap-1">
          <span>
            <BsInfo size={29} />
          </span>
          <span className="font-bold">Info Task</span>
        </div>
      </div>
      <div className="w-full flex flex-col gap-8 items-center">
        <div className="flex items-center gap-1 w-full">
          <span><GoGoal size={18}/></span>
          <span className="font-semibold">Your Goal Progress</span>
        </div>
        <Goal reducer={reducer} state={state} />
      </div>
      <div className="w-full flex flex-col gap-8 items-center">
        <Timer />
      </div>  
      <PinnedSec reducer={reducer} state={state}/>
    </div>
  );
}

