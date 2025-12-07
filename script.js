const display = document.getElementById("display");

// Function to add numbers or operators to the display
function appendToDisplay(input) {
    display.value += input;
}

// Function to clear the screen
function clearDisplay() {
    display.value = "";
}

// Function to delete the last character
function deleteLast() {
    display.value = display.value.toString().slice(0, -1);
}

// Function to calculate the result
function calculateResult() {
    try {
        // Use eval to calculate the string
        // Note: eval() handles standard math like 2+2
        display.value = eval(display.value);
    } catch (error) {
        display.value = "Error";
    }
}