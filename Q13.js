let present = 0;
let absent = 0;

for(let i =0; i<30; i++){
    let attendence = Math.floor(Math.random() * 2)
    
    if(attendence === 1){
        present++;
    }
    else {
        absent++;
    }
    

}

console.log("Present :",present);
console.log("Absent is :",absent);

