import { useState, useEffect } from "react";

function Timer() {
  const [time, setTime] = useState<Date>(new Date());

  useEffect(() => {
    console.log("Mount");

    const intervalId = setInterval(() => {
      console.log(`Interval id: ${intervalId}`);
      setTime(new Date());
    }, 1000);

    return () => {
      console.log("Unmount");
      clearInterval(intervalId);
    };
  }, []);

  return <p>{time.toLocaleString()}</p>;
}

export default Timer;
