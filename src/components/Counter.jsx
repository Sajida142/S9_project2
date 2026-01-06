import { useState } from "react";
import "../styles/counter.css";

function Counter() {
  const [count, setCount] = useState(0);

  return (
    <div className="counter-page">
      <div className="counter-card">
        <h2>Counter</h2>
        <h1>{count}</h1>

        <div className="counter-buttons">
          <button onClick={() => setCount(count + 1)}>+</button>
          <button onClick={() => setCount(count - 1)}>-</button>
          <button className="reset" onClick={() => setCount(0)}>
            Reset
          </button>
        </div>
      </div>
    </div>
  );
}

export default Counter;
