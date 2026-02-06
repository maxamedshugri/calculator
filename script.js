let display = document.getElementById("display");

const MAX_FIRST_DIGITS = 14;
const MAX_NEXT_DIGITS = 10;
const operators = ["+", "-", "*", "/", "%"];

function adjustFont() {
  let length = display.innerText.length;

  if (length > 20) {
    display.style.fontSize = "20px";
  } else if (length > 16) {
    display.style.fontSize = "26px";
  } else {
    display.style.fontSize = "36px";
  }
}

function append(value) {
  let current = display.innerText;

  // split by operators si aan u ogaano number-kii u dambeeyay
  let parts = current.split(/[\+\-\*\/%]/);
  let lastNumber = parts[parts.length - 1];

  // hubi digit limit-ka number-kii u dambeeyay
  let maxDigits = current.match(/[\+\-\*\/%]/)
    ? MAX_NEXT_DIGITS
    : MAX_FIRST_DIGITS;

  if (!operators.includes(value) && lastNumber.replace(".", "").length >= maxDigits) {
    return;
  }

  // ka hortag laba operator oo isku xiga
  if (operators.includes(value) && operators.includes(current.slice(-1))) {
    return;
  }

  if (current === "0" && !operators.includes(value)) {
    display.innerText = value;
  } else {
    display.innerText += value;
  }

  adjustFont();
}

function clearAll() {
  display.innerText = "0";
  display.style.fontSize = "36px";
}

function deleteLast() {
  display.innerText = display.innerText.slice(0, -1) || "0";
  adjustFont();
}

function calculate() {
  try {
    display.innerText = eval(display.innerText).toString();
    adjustFont();
  } catch {
    display.innerText = "Error";
  }
}
