
function add(a, b) {
    return a + b;
}

function subtract(a, b) {
    return a - b;
}

function multiply(a, b) {
    return a * b;
}

function calculate(a, b, operations) {

    return operations(a, b)


}
console.log(calculate(5, 6, add));
console.log(calculate(5, 6, subtract));
console.log(calculate(5, 6, multiply));
