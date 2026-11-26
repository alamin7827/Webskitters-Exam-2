let products = [
    { name: "Laptop", stock: 5 },
    { name: "Mobile", stock: 0 },
    { name: "Mouse", stock: 60 },
    { name: "Keyboard", stock: 8 },
    { name: "Monitor", stock: 30 },
    { name: "Headphone", stock: 75 },
    { name: "Charger", stock: 0 }
];

let below10 = products.filter(product => product.stock < 10 && product.stock > 0);

let zeroStock = products.filter(product => product.stock === 0);

let above50 = products.filter(product => product.stock > 50);

console.log("Below 10:", below10);
console.log("Zero Stock:", zeroStock);
console.log("Above 50:", above50);