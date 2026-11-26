let products = [
    { name: "Laptop", category: "Electronics" },
    { name: "Mobile", category: "Electronics" },
    { name: "Shirt", category: "Clothing" },
    { name: "Jeans", category: "Clothing" },
    { name: "Rice", category: "Grocery" },
    { name: "Mouse", category: "Electronics" },
    { name: "Shoes", category: "Footwear" },
    { name: "Bread", category: "Grocery" }
];

let Category = products.map((product) => product.category);
let unicCategory = [...new Set(Category)]

console.log(unicCategory);
