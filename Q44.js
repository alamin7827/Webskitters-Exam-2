let productName = "Laptop";
let year = new Date().getFullYear();
let uniqueNum = 101;

let sku = productName.slice(0,3).toUpperCase()+"-"+year+"-"+uniqueNum;

console.log(sku);

