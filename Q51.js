let students =[
    {name:"sumon", attendence:"present"},
    {name:"Alamin", attendence:"present"},
    {name:"Santunu", attendence:"absent"},
    {name:"Royal", attendence:"present"},
    {name:"salini", attendence:"absent"},

];

let present = 0, absent = 0;

students.forEach((student) => {
    if(student.attendence === "present"){
        present++;

    }
    else{
        absent++;
    }
})

console.log("Present is :",present);
console.log("Absent is :",absent);

