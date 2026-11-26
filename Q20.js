let stock = 100;


while (stock > 0) {
    sold = 60;

    if(sold <=0){
        console.log("Enter valid quatity");
        break;
    }
    else if(sold > stock){
        console.log("Not enough stock now");
        break;
    }
    else{
        stock -=sold;
        console.log("Successfully Buy-",sold);
        console.log("Now Stock is :",stock);
        break;
    }

}

