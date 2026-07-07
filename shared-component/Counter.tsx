import { useState } from "react";
import "./Counter.css";

type CounterProps = {
  runtime: "Electron" | "Tauri";
};

export default function Counter({ runtime }: CounterProps) {
  const [count, setCount] = useState(0);

  return (
    <div className="counter-app">
      <h1>Tauri vs Electron Demo</h1>
      <span className={`badge badge-${runtime.toLowerCase()}`}>{runtime}</span>
      <p className="count-value">{count}</p>
      <div className="button-row">
        <button onClick={() => setCount((c) => c + 1)}>+1</button>
        <button onClick={() => setCount(0)}>Reset</button>
      </div>
    </div>
  );
}
