import { useEffect, useState } from "react";
import { toJalaali, jalaaliMonthLength, jalaaliWeek, jalaaliToDateObject } from "jalaali-js";

import DayButton from "./DayButton";

export default function Calender({ reducer, state }) {
  const [days, setDays] = useState([]);

  const endays = [
    "Sunday",
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Frinday",
    "Saturday",
  ];

  const fadays = [
    "شنبه",
    "یکشنبه",
    "دوشنبه",
    "سه شنبه",
    "چهارشنبه",
    "پنج شنبه",
    "جمعه",
  ];

  useEffect(() => {
    if (state.language === "En") {
      const enDaysOfMonth = new Date(
        state.date.getFullYear(),
        state.date.getMonth() + 1,
        0
      ).getDate();
      const enDays = [];

      for (let i = 1; i <= enDaysOfMonth; i++) {
        enDays.push({
          number: i,
          name: endays[
            new Date(
              state.date.getFullYear(),
              state.date.getMonth(),
              i
            ).getDay()
          ],
          isSelected: i == state.date.getDate(),
          dateObject: new Date(
            state.date.getFullYear(),
            state.date.getMonth(),
            i
          ),
        });
      }

      setDays(enDays);
    } else {
      const jalaaliDate = toJalaali(state.date);
      const faDaysInMonth = jalaaliMonthLength(jalaaliDate.jy, jalaaliDate.jm);
      const jaldays = [];
      let dayIndex =
        (7 -
          ((jalaaliWeek(jalaaliDate.jy, jalaaliDate.jm, 1).friday.jd - 1) % 7) +
          6) %
        7;
      for (let i = 1; i <= faDaysInMonth; i++) {
        jaldays.push({
          number: i,
          name: fadays[dayIndex % 7],
          isSelected: i == jalaaliDate.jd,
          dateObject: jalaaliToDateObject(jalaaliDate.jy, jalaaliDate.jm, i)
        });
        dayIndex++;
      }

      setDays(jaldays);
    }
  }, [state]);


  return (
    <div className="bg-white flex items-center w-full mt-2 py-1 rounded-xl theme-shadow h-[130px]">
      <div
        className="flex items-center gap-5 overflow-x-scroll w-full h-[120px] px-6
                  [&::-webkit-scrollbar]:h-1.5
                  [&::-webkit-scrollbar]:w-1/2
                  [&::-webkit-scrollbar-track]:rounded-full
                  [&::-webkit-scrollbar-thumb]:rounded-full
                [&::-webkit-scrollbar-thumb]:bg-gray-300
                ">
        {days.map(({ number, name, isSelected, dateObject }, index) => (
          <DayButton
            key={index}
            number={number}
            name={name}
            isSelected={isSelected}
            dateObject={dateObject}
            reducer={reducer}
          />
        ))}
      </div>
    </div>
  );
}
