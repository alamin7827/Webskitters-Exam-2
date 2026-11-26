let num1 = 20;
let num2 = 10;
let operator = "/";

switch (operator) {
    case "+":
        console.log("Result:", num1 + num2);
        break;

    case "-":
        console.log("Result:", num1 - num2);
        break;

    case "*":
        console.log("Result:", num1 * num2);
        break;

    case "/":
        if (num2 !== 0) {
            console.log("Result:", num1 / num2);
        }
        else {
            console.log("Cannot divide by zero");
        }
        break;

    case "%":
        if (num2 !== 0) {
            console.log("Result:", num1 % num2);
        }
        else {
            console.log("Cannot calculate modulus by zero");
        }
        break;

    default:
        console.log("Invalid Operator");
}