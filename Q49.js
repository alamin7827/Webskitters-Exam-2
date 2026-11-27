let cart = [
    { name: "Laptop", price: 50000, quantity: 2 },
    { name: "Mouse", price: 500, quantity: 3 },
    { name: "Keyboard", price: 1500, quantity: 2 },
    { name: "Monitor", price: 12000, quantity: 1 }
];

cart.forEach((product) => {
    console.log(product);
    console.log("Subtotal is :",product.price * product.quantity);
    
    
})