let basic = 20000;
let hra = (20 / 100) * basic;
let da = (10 / 100) * basic;
let pf = (12 / 100) * basic;

let netSalary = basic + hra + da - pf;

console.log("Basic Salary:", basic);
console.log("HRA:", hra);
console.log("DA:", da);
console.log("PF:", pf);
console.log("Net Salary:", netSalary);