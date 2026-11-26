let products =[];

for(let i=1; i<=50; i++){
    products.push({
        id:1,
        name:"Product " + i
    })
}

// console.log(products);
console.log("First 10 products-----------");
console.log(products.slice(0,10));

console.log("Next 10 products-----------");
console.log(products.slice(10,20));

console.log("Last 10 products-----------");
console.log(products.slice(40,50));



