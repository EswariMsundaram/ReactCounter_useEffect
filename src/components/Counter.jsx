import { useState, useEffect } from "react";

function Counter() {
  const [historyTracking, setHistoryTracking] = useState([]);
  const [counter, setCounter] = useState(0);
  const [stepValue, setStepValue] = useState(1);

  useEffect(() => {
    setHistoryTracking((prevHistory) =>
      prevHistory.length > 0 && prevHistory.at(-1) === counter
        ? prevHistory
        : [...prevHistory, counter]
    );
  }, [counter]);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === "ArrowUp") {
        setCounter((c) => c + stepValue);
      } else if (e.key === "ArrowDown") {
        setCounter((c) => c - stepValue);
      }
    };

    window.addEventListener("keydown", onKeyDown);

    //cleanup function and removes the old event listener
    return () => window.removeEventListener("keydown", onKeyDown); 
  }, [stepValue]); // dependency value - re-runs every time the stepValue changes

  const handleClickAdd = () => {
    setCounter(counter + stepValue);
  };

  const handleClickSub = () => {
    setCounter(counter - stepValue);
  };
  const handleReset = () => {
    setCounter(0);
    setHistoryTracking([]); //clears history when resetting
  };

  const handleStepValue = (e) => {
    const val = Number(e.target.value);
    if (Number.isNaN(val) || val < 1) { //makesure the val is number
      setStepValue(1);
    } else {
      setStepValue(Math.floor(val)); // rounds the number val
    }
  };

  return (
    <div>
      Counter
      <div>{counter}</div>
      <div>
        <button onClick={handleClickAdd}>Increment</button>
        <button onClick={handleClickSub}>Decrement</button>
        <button onClick={handleReset}>Reset</button>
      </div>
      <div>
        <p>
          Step Value:
          <input
            type="number"
            min="1"
            value={stepValue}
            onChange={handleStepValue}
          />
        </p>
      </div>
      <div>
        <p>Count History</p>
        <ul>
          {historyTracking.length === 0 ? (
            <li>No Counter History values</li>
          ) : (
            historyTracking.map((val, index) => <li key={index}>{val}</li>) // index keeps track of the values that adds, removes from array
          )}
        </ul>
        <p>Use Up/Down arrow key to change the counter</p>
      </div>
    </div>
  );
}
export default Counter;
