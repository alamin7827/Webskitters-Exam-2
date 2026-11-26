let number = 12345;
let rev = 0;

while(number>0){
    let last = number % 10;
    rev = (rev * 10) + last;    
    number = Math.floor(number/10);
}

console.log("Number is :",rev);
