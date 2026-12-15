import { useState } from "react";
import Display from "./components/Display.jsx";
import Keypad from "./components/Keypad.jsx";
import { computeResult, DIV_ZERO_MESSAGE } from "./utils/calculator.js";
import "./App.css";

function App() {
  const [display, setDisplay] = useState("0");
  const [history, setHistory] = useState("");
  const [firstOperand, setFirstOperand] = useState(null);
  const [operator, setOperator] = useState(null);
  const [overwrite, setOverwrite] = useState(false);

  const isError = display === DIV_ZERO_MESSAGE;

  function handleDigit(digit) {
    if (overwrite) {
      if (operator === null) {
        setHistory("");
      }
      setDisplay(digit);
      setOverwrite(false);
      return;
    }
    setDisplay(display === "0" ? digit : display + digit);
  }

  function handleDecimal() {
    if (overwrite) {
      if (operator === null) {
        setHistory("");
      }
      setDisplay("0.");
      setOverwrite(false);
      return;
    }
    if (display.includes(".")) return;
    setDisplay(display + ".");
  }

  function handleOperator(op) {
    if (isError) return;

    if (operator !== null && overwrite) {
      setOperator(op);
      setHistory(firstOperand + " " + op);
      return;
    }

    if (operator !== null && !overwrite) {
      const result = computeResult(firstOperand, display, operator);
      if (result === DIV_ZERO_MESSAGE) {
        showDivideByZero(firstOperand + " " + operator + " " + display + " =");
        return;
      }
      setFirstOperand(result);
      setDisplay(result);
      setHistory(result + " " + op);
      setOperator(op);
      setOverwrite(true);
      return;
    }

    setFirstOperand(display);
    setHistory(display + " " + op);
    setOperator(op);
    setOverwrite(true);
  }

  function handleEquals() {
    if (operator === null || overwrite) return;

    const expression = firstOperand + " " + operator + " " + display + " =";
    const result = computeResult(firstOperand, display, operator);

    if (result === DIV_ZERO_MESSAGE) {
      showDivideByZero(expression);
      return;
    }

    setHistory(expression);
    setDisplay(result);
    setFirstOperand(null);
    setOperator(null);
    setOverwrite(true);
  }

  function showDivideByZero(expression) {
    setHistory(expression);
    setDisplay(DIV_ZERO_MESSAGE);
    setFirstOperand(null);
    setOperator(null);
    setOverwrite(true);
  }

  function handleClear() {
    setDisplay("0");
    setHistory("");
    setFirstOperand(null);
    setOperator(null);
    setOverwrite(false);
  }

  function handleDelete() {
    if (isError) {
      handleClear();
      return;
    }
    if (overwrite) return;
    if (display.length <= 1 || (display.length === 2 && display[0] === "-")) {
      setDisplay("0");
      return;
    }
    setDisplay(display.slice(0, -1));
  }

  function handleButtonClick(label) {
    if (label >= "0" && label <= "9" && label.length === 1) {
      handleDigit(label);
    } else if (label === ".") {
      handleDecimal();
    } else if (label === "C") {
      handleClear();
    } else if (label === "DEL") {
      handleDelete();
    } else if (label === "=") {
      handleEquals();
    } else {
      handleOperator(label);
    }
  }

  return (
    <div className="calculator">
      <h1 className="calculator-title">Calculator</h1>
      <Display history={history} value={display} />
      <Keypad onButtonClick={handleButtonClick} />
    </div>
  );
}

export default App;