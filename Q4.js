let unit = 200;
let bill =0;

if(unit<=100){
    bill = unit * 5;

}
else if (unit<=200) {
    bill = ((unit-100) * 7) + (100 * 5);
    
}
else if(unit>200){
    bill = (100 * 5) +(100* 7) + ((unit-200)*10);
}

console.log("unit is :",unit);
console.log("Bill is :",bill);


