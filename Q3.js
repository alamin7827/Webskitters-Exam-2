let price = 12000;
let discount = 0;

if (price > 10000) {
    discount = (20 / 100) * price;
}
else if (price > 5000) {
    discount = (15 / 100) * price;
}
else if (price > 2000) {
    discount = (10 / 100) * price;
}
else {
    discount = 0;
}

let finalAmount = price - discount;

console.log("Original Price:", price);
console.log("Discount:", discount);
console.log("Final Amount:", finalAmount);