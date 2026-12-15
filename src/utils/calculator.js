export const DIV_ZERO_MESSAGE = "Cannot divide by 0";

export function computeResult(numStr1, numStr2, op) {
  const a = parseFloat(numStr1);
  const b = parseFloat(numStr2);
  let result = 0;

  if (op === "+") {
    result = a + b;
  } else if (op === "-") {
    result = a - b;
  } else if (op === "*") {
    result = a * b;
  } else if (op === "/") {
    if (b === 0) {
      return DIV_ZERO_MESSAGE;
    }
    result = a / b;
  } else {
    return numStr2;
  }

  return String(parseFloat(result.toFixed(10)));
}