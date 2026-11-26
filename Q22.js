let product =[34,5,7,23,67,85,45];

let min = Math.min(...product);
console.log("Minimum is :",min);

let max = Math.max(...product);
console.log("Maximum is :",max);

let total =0;
product.forEach((value) => total +=value);
console.log("Total is :",total);

let Average = total / product.length;
console.log('Average is :',Average);


