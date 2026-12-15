import "./Button.css";

function Button({ label, extraClass = "", onClick }) {
  return (
    <button className={"btn " + extraClass} onClick={() => onClick(label)}>
      {label}
    </button>
  );
}

export default Button;