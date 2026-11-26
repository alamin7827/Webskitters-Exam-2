let cart = [
    { name: "Laptop", price: 50000, quantity: 1 },
    { name: "Mobile", price: 20000, quantity: 2 },
    { name: "Mouse", price: 800, quantity: 3 },
    { name: "Keyboard", price: 1500, quantity: 2 },
    { name: "Headphone", price: 2000, quantity: 1 }
];


let TotalCart = cart.reduce((price,product) => {
    price += product.price * product.quantity;
    return price;

},0)
console.log("Total Price is :",TotalCart);
