import { useState, useEffect } from "react";
import Heading from "./assets/Components/Heading";
import InputBar from "./assets/Components/InputBar";
import List from "./assets/Components/List";
import "./App.css";

function App() {
  const [count, setCount] = useState(0);

  // Timer
  const [time, setTime] = useState(0);
  const [running, setRunning] = useState(false);

  const [items, setItems] = useState([
    "Apple",
    "Milk",
    "Banana",
    "kivi",
    "Bread"
  ]);

  const addItem = (item) => {
    if (item.trim() !== "") {
      setItems([...items, item]);
    }
  };

  // Timer logic
  useEffect(() => {
    let interval;

    if (running) {
      interval = setInterval(() => {
        setTime((prev) => prev + 1);
      }, 1000);
    }

    return () => clearInterval(interval);
  }, [running]);

  return (
    <div className="main">

      {/* Counter */}
      <h1 className="count">{count}</h1>

      <div className="btns">
        {/* Add → counter + timer start */}
        <button onClick={() => {
          setCount(count + 1);
          setRunning(true);
        }}>
          Add
        </button>

        {/* Sub → only counter decrease */}
        <button onClick={() => setCount(count - 1)}>
          Sub
        </button>
      </div>

      {/* Timer */}
      <h2 className="num"> {time}s</h2>

      {/* Optional Reset */}
      <div className="btns">
        <button onClick={() => {
          setTime(0);
          setRunning(false);
        }}>
          
        </button>
      </div>

      <InputBar onAdd={addItem} />
      <Heading />
      <List items={items} />

    </div>
  );
}

export default App;