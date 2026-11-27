function status(){
    console.log("order is complete");
    

}

function processOrder(fun){
    console.log("Order is processing");
    console.log("order is shipped");
    
    fun();

}

processOrder(status);