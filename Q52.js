let products = [
    { name: "Laptop", category: "Electronics" },
    { name: "Mobile", category: "Electronics" },
    { name: "Shirt", category: "Clothing" },
    { name: "Keyboard", category: "Electronics" },
    { name: "Jeans", category: "Clothing" },
    { name: "Chair", category: "Furniture" }
];



let categoryCount = {};


products.forEach((product) =>{
    let category = product.category;

    if(categoryCount[category]){
        categoryCount[category]++;
    }
    else{
        categoryCount[category] = 1;
    }


});

console.log(categoryCount);
