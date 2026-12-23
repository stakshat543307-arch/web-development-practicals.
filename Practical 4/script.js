const firstNumberInput = document.getElementById("first-number");
const secondNumberInput = document.getElementById("second-number");
const resultOutput = document.getElementById("result");
const operationButtons = document.querySelectorAll("[data-operation]");

operationButtons.forEach((button) => {
  button.addEventListener("click", () => {
    if (firstNumberInput.value.trim() === "" || secondNumberInput.value.trim() === "") {
      resultOutput.textContent = "Please enter both numbers first.";
      return;
    }

    const firstValue = Number(firstNumberInput.value);
    const secondValue = Number(secondNumberInput.value);
    const operation = button.dataset.operation;
    let result;

    if (operation === "add") {
      result = firstValue + secondValue;
    } else if (operation === "subtract") {
      result = firstValue - secondValue;
    } else if (operation === "multiply") {
      result = firstValue * secondValue;
    } else if (operation === "divide") {
      if (secondValue === 0) {
        resultOutput.textContent = "A number cannot be divided by zero.";
        return;
      }
      result = firstValue / secondValue;
    }

    resultOutput.textContent = `Result: ${result}`;
  });
});