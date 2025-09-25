import { useEffect, useState } from "react";
import { toJalaali } from "jalaali-js";

import { IoMdArrowDropleft } from "react-icons/io";
import { IoMdArrowDropright } from "react-icons/io";
import { GrPowerReset } from "react-icons/gr";

export default function ShowDate({ reducer, state }) {
  const [showDate, setShowDate] = useState("");

  const enMonths = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ];

  const faMonths = [
    "فروردین",
    "اردیبهشت",
    "خرداد",
    "تیر",
    "مرداد",
    "شهریور",
    "مهر",
    "آبان",
    "آذر",
    "دی",
    "بهمن",
    "اسفند",
  ];

  useEffect(() => {
    if (state.language === "En") {
      setShowDate(
        `${state.date.getFullYear()} ${enMonths[
          state.date.getMonth()
        ].substring(0, 3)} ${state.date.getDate()}`
      );
    } else {
      const jalaaliDate = toJalaali(state.date);
      setShowDate(
        `${jalaaliDate.jy}/${faMonths[jalaaliDate.jm - 1]}/${jalaaliDate.jd}`
      );
    }
  }, [state]);

  function resetDate() {
    reducer({
      type: "reset-date",
      payload: {},
    });
  }

  function increaseDate() {
    reducer({
      type: "increase-date",
      payload: {},
    });
  }

  function decreaseDate() {
    reducer({
      type: "decrease-date",
      payload: {},
    });
  }

  return (
    <div className="flex items-center gap-2 w-5/12 justify-end">
      <button className="cursor-pointer" onClick={resetDate}>
        <GrPowerReset size={18} />
      </button>
      <span className="font-semibold">{showDate}</span>
      <div className="flex items-center">
        <button className="cursor-pointer" onClick={decreaseDate}>
          <IoMdArrowDropleft size={26} />
        </button>
        <button className="cursor-pointer" onClick={increaseDate}>
          <IoMdArrowDropright size={26} />
        </button>
      </div>
    </div>
  );
}
