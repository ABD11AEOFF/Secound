import React, { useState, useRef, useEffect } from "react";
import "./Secound.css"

export default function Secound() {
  const [seconds, setSeconds] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const intervalRef = useRef(null); 

  useEffect(() => {
    if (isRunning) {
      if (intervalRef.current !== null) return;

      intervalRef.current = setInterval(() => {
        setSeconds((prev) => prev + 1);
      }, 1000);
    } else {
      if (intervalRef.current !== null) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
    }

    return () => {
      if (intervalRef.current !== null) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
    };
  }, [isRunning]);

  const handleStart = () => setIsRunning(true);
  const handleToggle = () => setIsRunning((prev) => !prev);
  const handleReset = () => {
    setIsRunning(false);
    setSeconds(0);
  };

  return (
    <div className="Secound-container">
        <img src="https://icons.iconarchive.com/icons/microsoft/fluentui-emoji-mono/128/Two-Oclock-icon.png" alt="" />
      <h1 className="Secound-display">{seconds} сек</h1>
      <div className="Secound-buttons">
        {/* Старт батырмасы тек таймер жүрмей тұрғанда көрсетіледі */}
        {!isRunning && seconds === 0 && (
          <button className="start" onClick={handleStart}>Старт</button>
        )}

        <button className="pawza" onClick={handleToggle}>
          {isRunning ? "Пауза" : "Продолжить"}
        </button>
        <button className="delete" onClick={handleReset}>Сброс</button>
      </div>
    </div>
  );
}
