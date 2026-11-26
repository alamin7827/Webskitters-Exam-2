let students = [
    { name: "Rahul", marks: 85 },
    { name: "Amit", marks: 75 },
    { name: "Riya", marks: 95 },
    { name: "Sumon", marks: 65 },
    { name: "Priya", marks: 90 }
];

let ranking = students.sort((st1,st2) =>{
    return st2.marks - st1.marks;
})

console.log("Ranking is :",ranking);
