let balance = 5000;
let withdraw = 900;

console.log("Check", "Withdraw");

let option = "Withdraw";

switch (option) {
    case "Check": console.log("Balance is :", balance);
        break;

    case "Withdraw": if (balance >= withdraw && (withdraw % 100 == 0) && withdraw>0) {
        balance -= withdraw;
        console.log("Withdrow Succesfully :", withdraw);
        console.log("Remaining Balance is :", balance);
        break;

    }
    else {
        console.log("No sufficient balance");
        break;

    }
    default:
        console.log("Invalid Input");



}