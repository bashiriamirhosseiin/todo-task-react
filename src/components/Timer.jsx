import { useState, useEffect } from "react";

export default function Timer() {

  const [utcTime, setUtcTime] = useState(new Date());

  useEffect(() => {
    const interval = setInterval(() => {
      setUtcTime(new Date());
    }, 1000); 

    return () => clearInterval(interval);
  }, []);

  const hours = utcTime.getUTCHours().toString().padStart(2, "0");
  const minutes = utcTime.getUTCMinutes().toString().padStart(2, "0");
  const seconds = utcTime.getUTCSeconds().toString().padStart(2, "0");

  return (
    <div className="flex">
      <p className="font-bold text-xl">
        {hours}:{minutes}:{seconds}
      </p>
    </div>
  );
}

