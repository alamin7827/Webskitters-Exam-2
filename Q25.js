let products = [
    { name: "Laptop", price: 50000, stock: 5 },
    { name: "Mobile", price: 20000, stock: 0 },
    { name: "Keyboard", price: 1500, stock: 10 },
    { name: "Mouse", price: 800, stock: 0 },
    { name: "Monitor", price: 12000, stock: 3 },
    { name: "Headphone", price: 2500, stock: 8 }
];

let priceIncrease = products.map((product) => ((10/100)*product.price)+product.price);
console.log(priceIncrease);

