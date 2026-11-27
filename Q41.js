let str = "RacEcaR";
let smallStr = str.toLowerCase();

let rev = "";

for(let i = smallStr.length-1; i>=0; i--){
    rev +=smallStr[i];
    
}

if (smallStr === rev){
    console.log("Plaindrome");
    
}
else{
    console.log("Not palindrome");
    
}


