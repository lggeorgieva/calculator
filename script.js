
const display = document.querySelector("#display");
const digitButtons = document.querySelectorAll(".digit");
const operatorButtons = document.querySelectorAll(".operator");
const equalsButton =document.querySelector("#equals");

let shouldResetDisplay = false;

let currentNumber = "0";
let firstNumber = "";
let operator = null;
let secondNumber = "";
let justEvaluated = false;


operatorButtons.forEach((button) => {
button.addEventListener("click", () => {
    if(operator!== null && !shouldResetDisplay){
        secondNumber = currentNumber;
        const result = operate(operator, firstNumber, secondNumber);
        currentNumber = String(result);
        updateDisplay();
    }
    firstNumber = currentNumber;
    operator = button.textContent.trim();
    shouldResetDisplay = true;
});
});

equalsButton.addEventListener("click", ()=> {
    if(operator === null || firstNumber ==="") return;
    secondNumber = currentNumber;
    const result = operate(operator, firstNumber, secondNumber);
    currentNumber = String(result);
    firstNumber = "";
    operator = null;
    secondNumber = "";
    updateDisplay();
})

function updateDisplay(){
    display.textContent = currentNumber;
}

function appendDigit(digit){
    if(shouldResetDisplay){
        currentNumber = digit;
        shouldResetDisplay = false;}
        else{ currentNumber = currentNumber ==="0"?  digit: currentNumber + digit;
        }
        updateDisplay();
}

digitButtons.forEach((button) => {
 button.addEventListener("click", ()=>{
    appendDigit(button.textContent.trim());
 } );  
});


const clearButton = document.querySelector("#clear");
function clearCalculator(){
    currentNumber = "0";
    firstNumber = "";
    operator = null;
    secondNumber = "";
    updateDisplay();
}

clearButton.addEventListener("click", clearCalculator);


updateDisplay();

function add(a, b){ 
    return a +b;
    
}

function subtract(a, b){ 
    return a - b;
    
}

function multiply (a, b){ 
    return a * b;
    
}

function divide(a, b){ 
    if(b===0){
        return ("Error");
    }
    else{
        return a/b;
    }
    
}

function operate(op, a, b){
    a = Number(a);
    b = Number(b);

    switch(op){
       case "+":
          return add(a, b);
        case "-":
          return subtract(a, b);
        case "*":
          return multiply(a, b);
        case "/":
          return divide(a, b);
        default:
            return null;

    }
}