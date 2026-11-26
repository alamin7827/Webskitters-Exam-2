let UserName = "Alamin_675";
let valid = true;

if(UserName.length < 5 || UserName.length >15){
    valid =false;
}

for(let i=0; i<UserName.length; i++){
   let ch = UserName[i];
   if (!(ch >= 'a' && ch<='z') &&
       !(ch >= 'A' && ch<='Z') &&
       !(ch >= '0' && ch<='9') &&
        ch != '_') 
    {
     valid =false;
     break;
    
    }
   
}

if(valid){
    console.log("valid UserName :",UserName);
    
}
else {
    console.log("Not valid User name");
    
}
