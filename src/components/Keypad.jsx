import Button from "./Button.jsx";
import "./Keypad.css";

function Keypad({ onButtonClick }) {
  return (
    <div className="keypad">
      <Button label="C" extraClass="btn-wide btn-clear" onClick={onButtonClick} />
      <Button label="DEL" extraClass="btn-delete" onClick={onButtonClick} />
      <Button label="/" extraClass="btn-operator" onClick={onButtonClick} />

      <Button label="7" onClick={onButtonClick} />
      <Button label="8" onClick={onButtonClick} />
      <Button label="9" onClick={onButtonClick} />
      <Button label="*" extraClass="btn-operator" onClick={onButtonClick} />

      <Button label="4" onClick={onButtonClick} />
      <Button label="5" onClick={onButtonClick} />
      <Button label="6" onClick={onButtonClick} />
      <Button label="-" extraClass="btn-operator" onClick={onButtonClick} />

      <Button label="1" onClick={onButtonClick} />
      <Button label="2" onClick={onButtonClick} />
      <Button label="3" onClick={onButtonClick} />
      <Button label="+" extraClass="btn-operator" onClick={onButtonClick} />

      <Button label="0" extraClass="btn-wide" onClick={onButtonClick} />
      <Button label="." onClick={onButtonClick} />
      <Button label="=" extraClass="btn-equals" onClick={onButtonClick} />
    </div>
  );
}

export default Keypad;