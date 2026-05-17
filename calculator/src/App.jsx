import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

function App() {
  const [result, setResult] = useState("");
  const handleButtonClick = (value) => {

    if(value === "=") {
      try {
        const evalResult = eval(result);
        setResult(evalResult.toString());
      } catch (error) {
        setResult("Error");
      }
      return;
    }

    const newResult = [...result, value].join("");
    setResult(newResult);
  };

  return (
    <>
      <div className="container">
        <div className="calculator">
            <input type="text" value={result} className="display" disabled />
            <span className="total">Result: {result}</span>
            <button className="clear" onClick={() => setResult("")}>C</button>
            <div className="buttons">
                <button className="btn" onClick={() => handleButtonClick(7)} value={7}>7</button>
                <button className="btn" onClick={() => handleButtonClick(8)} value={8}>8</button>
                <button className="btn" onClick={() => handleButtonClick(9)} value={9}>9</button>
                <button className="btn" onClick={() => handleButtonClick('/')} value="/">/</button>
                <button className="btn" onClick={() => handleButtonClick(4)} value={4}>4</button>
                <button className="btn" onClick={() => handleButtonClick(5)} value={5}>5</button>
                <button className="btn" onClick={() => handleButtonClick(6)} value={6}>6</button>
                <button className="btn" onClick={() => handleButtonClick('*')} value={"*"}>*</button>
                <button className="btn" onClick={() => handleButtonClick(1)} value={1}>1</button>
                <button className="btn" onClick={() => handleButtonClick(2)} value={2}>2</button>
                <button className="btn" onClick={() => handleButtonClick(3)} value={3}>3</button>
                <button className="btn" onClick={() => handleButtonClick('-')} value={"-"}>-</button>
                <button className="btn" onClick={() => handleButtonClick(0)} value={0}>0</button>
                <button className="btn" onClick={() => handleButtonClick('.')} value={"."}>.</button>
                <button className="btn" onClick={() => handleButtonClick('=')} value={"="}>=</button>
                <button className="btn" onClick={() => handleButtonClick('+')} value={"+"}>+</button>
            </div>
        </div>
      </div>
    </>
  )
}

export default App
