let Rightpassword ="alamin";
let attempts = 0;


while(attempts <3){
    let password = "alamn";
    if(Rightpassword === password){
        console.log("Login successfully");
        break;
        
    }
    else{
        attempts++;
    }

    
}

if(attempts === 3 ){
    console.log("You reached out 3! Locked account");
    
}

