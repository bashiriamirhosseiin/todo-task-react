import { useEffect, useState } from "react";
import { CircularProgressbar, buildStyles } from "react-circular-progressbar";
import "react-circular-progressbar/dist/styles.css";

export default function Goal({ reducer, state }) {
  const [percentage, setPercentage] = useState(0);
  const [color, setColor] = useState("");

  useEffect(() => {
    const compareAppDate = new Date(
      state.date.getFullYear(),
      state.date.getMonth(),
      state.date.getDate()
    );
    const allTasks = state.tasks.filter((task) => {
      const compareTaskDate = new Date(
        task.date.getFullYear(),
        task.date.getMonth(),
        task.date.getDate()
      );
      return +compareAppDate === +compareTaskDate;
    }).length;
    const doneTasks = state.tasks.filter((task) => {
      const compareTaskDate = new Date(
        task.date.getFullYear(),
        task.date.getMonth(),
        task.date.getDate()
      );
      return +compareAppDate === +compareTaskDate && task.isDone;
    }).length;

    setPercentage(Math.floor((doneTasks / allTasks) * 100));
  }, [state]);

  useEffect(()=>{
    if(percentage <= 20){
      setColor("#d32f2f");
    }else if(percentage > 10 && percentage <= 40){
      setColor("#d3a323");
    }else if(percentage > 40 && percentage <= 80){
      setColor("#4B0082");
    }else{
      setColor("#2e7d32");
    }
  }, [percentage]);

  return (
    <div style={{ width: 150, height: 150 }}>
      <CircularProgressbar
        value={percentage}
        text={`${isNaN(percentage) ? 0 : percentage}%`}
        styles={buildStyles({
          pathColor: color,
          textColor: "#000",
          trailColor: "#eee",
        })}
      />
    </div>
  );
}
