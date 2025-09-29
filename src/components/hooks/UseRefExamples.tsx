import { useRef, useState } from "react";

function TimerRef() {
  const [seconds, setSeconds] = useState(0);
  const intervalRef = useRef<number | null>(null); // faqat number ishlatamiz

  const startTimer = () => {
    if (intervalRef.current === null) {
      intervalRef.current = window.setInterval(() => {
        setSeconds((prev) => prev + 1);
      }, 1000);
    }
  };

  const stopTimer = () => {
    if (intervalRef.current !== null) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  };

  const resetTimer = () => {
    stopTimer();
    setSeconds(0);
  };

  return (
    <div>
      <p>Timer: {seconds}s</p>
      <button onClick={startTimer}>Start</button>
      <button onClick={stopTimer}>Stop</button>
      <button onClick={resetTimer}>Reset</button>
    </div>
  );
}

export default TimerRef;
