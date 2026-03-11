const display = document.getElementById("display");
const buttons = document.querySelectorAll(".btn");
const lastResult = document.getElementById("lastResult");

buttons.forEach(button => {
  button.addEventListener("click", () => {
    const value = button.getAttribute("data-value");

    if (value === "C") {
      display.value = "";
      lastResult.textContent = "";
      return;
    }

    if (value === "=") {
      try {
        const result = eval(display.value);
        lastResult.textContent = "Last Result: " + result;
        display.value = result;
      } catch {
        display.value = "Error";
      }
      return;
    }

    display.value += value;
  });
});