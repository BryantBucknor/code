import { useState } from "react"

function App() {
  const [count, setCount] = useState(0);
  const [countText, setCountText] = useState("");

  function add() {

    if (count === 10) {
      setCountText("Max Number Reached")
    }
    setCount(Number(count) + 1);
  }
  function sub() {

    if (count <= -5) {
      setCountText("Smallest Number Reached")
      return;
    }
    setCount(Number(count) - 1);
  }
  function double() {
    setCount(Number(count) * 2);
  }

  function halve() {
    setCount(Number(count) / 2);

  }

  function square() {
    setCount(Number(count) ** 2);
  }
  function reset() {
    setCount(0);
    setCountText("");
  }

  return (
    <div>
      <h1>{count}</h1>
      <h2>{countText}</h2>
      <button onClick={add}>Add</button>
      <button onClick={sub}>Subtract</button>
      <button onClick={double}>Double</button>
      <button onClick={halve}>Halve</button>
      <button onClick={square}>Square</button>
      <button onClick={reset}>Reset</button>

    </div>
  );
}

export default App;
