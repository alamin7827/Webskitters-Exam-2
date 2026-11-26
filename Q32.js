let students1 = [101, 102, 103, 104, 105, 106];

let students2 = [103, 104, 105, 107, 108, 109];


let commonId = students1.filter((student) =>{
    return students2.includes(student)
})

console.log("common id is:",commonId);

let unicFirst =students1.filter((student) =>{
    return !students2.includes(student)
})

console.log("students1 unic id:",unicFirst);


let unicSecond =students2.filter((student) =>{
    return !students1.includes(student)
})

console.log("students2 unic id:",unicSecond);



