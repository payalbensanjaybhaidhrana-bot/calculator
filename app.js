// Calculator display elements
const display = document.getElementById("display");
const expression = document.getElementById("expression");
const message = document.getElementById("message");

// Calculator values
let currentInput = "0";
let firstNumber = null;
let selectedOperator = null;
let shouldStartNewNumber = false;
let justCalculated = false;

// Four basic operation functions
function add(a, b) {
    return a + b;
}

function subtract(a, b) {
    return a - b;
}

function multiply(a, b) {
    return a * b;
}

function divide(a, b) {
    return a / b;
}

// Show the current number
function updateDisplay() {
    display.textContent = currentInput;
}

// Add a digit
function enterNumber(number) {
    if (shouldStartNewNumber || justCalculated) {
        currentInput = number;
        shouldStartNewNumber = false;
        justCalculated = false;
    } else if (currentInput === "0") {
        currentInput = number;
    } else if (currentInput.length < 14) {
        currentInput += number;
    }

    message.textContent = "Ready to calculate";
    updateDisplay();
}

// Add a decimal point
function enterDecimal() {
    if (shouldStartNewNumber || justCalculated) {
        currentInput = "0.";
        shouldStartNewNumber = false;
        justCalculated = false;
    } else if (!currentInput.includes(".")) {
        currentInput += ".";
    }
    updateDisplay();
}

// Run the selected operation
function calculate(a, b, operator) {
    switch (operator) {
        case "+":
            return add(a, b);
        case "-":
            return subtract(a, b);
        case "*":
            return multiply(a, b);
        case "/":
            if (b === 0) {
                return null;
            }
            return divide(a, b);
        default:
            return null;
    }
}

// Choose an operation
function chooseOperator(operator) {
    const number = Number(currentInput);

    if (!Number.isFinite(number)) {
        showError("Please enter a valid number");
        return;
    }

    if (selectedOperator !== null && !shouldStartNewNumber) {
        solve();
        if (message.textContent !== "Result ready") return;
    }

    firstNumber = Number(currentInput);
    selectedOperator = operator;
    expression.textContent = currentInput + " " + operatorSymbol(operator);
    shouldStartNewNumber = true;
    justCalculated = false;
    message.textContent = "Choose the next number";
}

// Display friendly operation symbols
function operatorSymbol(operator) {
    if (operator === "*") return "×";
    if (operator === "/") return "÷";
    return operator;
}

// Calculate the answer
function solve() {
    if (selectedOperator === null || firstNumber === null) {
        message.textContent = "Choose an operation first";
        return;
    }

    const secondNumber = Number(currentInput);

    if (!Number.isFinite(secondNumber)) {
        showError("Please enter a valid number");
        return;
    }

    if (selectedOperator === "/" && secondNumber === 0) {
        showError("Cannot divide by zero");
        return;
    }

    const answer = calculate(firstNumber, secondNumber, selectedOperator);

    if (answer === null || !Number.isFinite(answer)) {
        showError("This calculation is not possible");
        return;
    }

    expression.textContent =
        firstNumber + " " + operatorSymbol(selectedOperator) + " " + secondNumber + " =";

    // Keep the displayed answer readable
    currentInput = String(Number(answer.toPrecision(12)));
    firstNumber = null;
    selectedOperator = null;
    shouldStartNewNumber = true;
    justCalculated = true;

    message.textContent = "Result ready";
    updateDisplay();
}

// Show an error message
function showError(text) {
    message.textContent = text;
    expression.textContent = "";
    currentInput = "0";
    firstNumber = null;
    selectedOperator = null;
    shouldStartNewNumber = true;
    justCalculated = false;
    updateDisplay();
}

// Clear everything
function clearAll() {
    currentInput = "0";
    firstNumber = null;
    selectedOperator = null;
    shouldStartNewNumber = false;
    justCalculated = false;
    expression.textContent = "";
    message.textContent = "Ready to calculate";
    updateDisplay();
}

// Remove the last digit
function backspace() {
    if (shouldStartNewNumber || justCalculated) {
        return;
    }

    currentInput = currentInput.length > 1
        ? currentInput.slice(0, -1)
        : "0";

    if (currentInput === "-") {
        currentInput = "0";
    }

    updateDisplay();
}

// Change positive to negative or negative to positive
function changeSign() {
    if (currentInput !== "0") {
        currentInput = String(Number(currentInput) * -1);
        updateDisplay();
    }
}

// Convert current number to a percentage
function makePercent() {
    currentInput = String(Number(currentInput) / 100);
    updateDisplay();
}

// Handle keypad clicks
document.querySelector(".keypad").addEventListener("click", function(event) {
    const button = event.target.closest("button");
    if (!button) return;

    if (button.dataset.number !== undefined) {
        enterNumber(button.dataset.number);
        return;
    }

    if (button.dataset.operator) {
        chooseOperator(button.dataset.operator);
        return;
    }

    switch (button.dataset.action) {
        case "clear":
            clearAll();
            break;
        case "backspace":
            backspace();
            break;
        case "decimal":
            enterDecimal();
            break;
        case "equals":
            solve();
            break;
        case "sign":
            changeSign();
            break;
        case "percent":
            makePercent();
            break;
    }
});

// Keyboard support
document.addEventListener("keydown", function(event) {
    if (event.key >= "0" && event.key <= "9") {
        enterNumber(event.key);
    } else if (event.key === ".") {
        enterDecimal();
    } else if (["+", "-", "*", "/"].includes(event.key)) {
        chooseOperator(event.key);
    } else if (event.key === "Enter" || event.key === "=") {
        solve();
    } else if (event.key === "Backspace") {
        backspace();
    } else if (event.key === "Escape") {
        clearAll();
    }
});

// Start with zero on the display
updateDisplay();
