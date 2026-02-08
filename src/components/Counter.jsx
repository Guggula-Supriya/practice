import { useState } from "react";
import "./Counter.css";
function Counter() {
  const [count, setCount] = useState(0);
  return (
    <div>
      <h2>Count: {count}</h2>   {}
      <div className="btn-group">
        <button className="btn increase" onClick={() => setCount(count + 1)}>
          Increase
        </button>
        <button className="btn decrease" onClick={() => setCount(count - 1)}>
          Decrease
        </button>
        <button className="btn reset" onClick={() => setCount(0)}>
          Reset
        </button>
      </div>
    </div>
  );
}
export default Counter;
