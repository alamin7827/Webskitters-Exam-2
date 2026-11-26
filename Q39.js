let str = "Alamin 123 Hello";

let vowlesCount =0;
let consonent =0;
let digit = 0;
let space = 0;

for(let i =0; i<str.length; i++){
    let ch = str[i];
    if(ch === 'A' || ch === 'E' || ch === 'I' || ch === 'O' || ch === 'U' ||
      ch === 'a' || ch === 'e' || ch === 'i' || ch === 'o' || ch === 'u'
    ){
        vowlesCount++;
    }
    else if(ch>= '0' && ch<= '9'){
        digit++;
    }
    else if (ch == " "){
        space++;
    }
    else if((ch >= 'a' && ch>'z') || (ch >= 'A' && ch>'Z' )){
       consonent++;
    }
}



console.log("Total character",str.length);
console.log("Vowel is:",vowlesCount);
console.log("Consonent is :",consonent);
console.log("Digit is :",digit);
console.log("Space is :",space);





