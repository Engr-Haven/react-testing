import React, { useState } from "react";

function Counter() {
  const [count, setCount] = useState(0);
  const [error, setError] = useState("");

  const increaseCount = () => {
    setCount(count + 1);
    setError("");
  };

  const decreaseCount = () => {
    if (count > 0) {
      setCount(count - 1);
    } else {
      setError("Counter cannot go below zero, mate!");
      setTimeout(() => setError(""), 1500);
    }
  };

  const resetBtn = () => {
    if (count > 0) {
      setCount(0);
      setError("");
    } else {
      setError("Counter is already at zero, mate!");
      setTimeout(() => setError(""), 1500);
    }
  };

  return (
    <div>
      {error ? (
        <h3 style={{ color: "red", fontWeight: "bold" }}>{error}</h3>
      ) : (
        <h1>{count}</h1>
      )}
      <button onClick={increaseCount}>Increment</button>
      <button onClick={decreaseCount}>Decrement</button>
      <button onClick={resetBtn}>Reset</button>
    </div>
  );
}

export default Counter;
