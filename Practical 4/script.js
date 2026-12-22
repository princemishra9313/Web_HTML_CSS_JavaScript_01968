const firstInput = document.getElementById("num1");
const secondInput = document.getElementById("num2");
const resultBox = document.getElementById("result");
const message = document.getElementById("message");
const operationButtons = document.querySelectorAll("[data-op]");

function calculate(operation) {
  const first = Number(firstInput.value);
  const second = Number(secondInput.value);

  if (firstInput.value.trim() === "" || secondInput.value.trim() === "") {
    message.textContent = "Please enter both numbers first.";
    resultBox.textContent = "—";
    return;
  }

  let answer;

  if (operation === "add") answer = first + second;
  else if (operation === "subtract") answer = first - second;
  else if (operation === "multiply") answer = first * second;
  else if (operation === "divide") {
    if (second === 0) {
      resultBox.textContent = "—";
      message.textContent = "A number cannot be divided by zero.";
      return;
    }
    answer = first / second;
  }

  resultBox.textContent = Number.isInteger(answer) ? answer : answer.toFixed(4);
  message.textContent = "Calculation complete. Try another operation!";
}

operationButtons.forEach(function (button) {
  button.addEventListener("click", function () {
    calculate(button.dataset.op);
  });
});

document.getElementById("reset").addEventListener("click", function () {
  firstInput.value = "";
  secondInput.value = "";
  resultBox.textContent = "0";
  message.textContent = "Choose an operation to calculate.";
});
