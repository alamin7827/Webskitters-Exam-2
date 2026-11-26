let students = [
    { name: "Rahul", age: 20, marks: 85 },
    { name: "Amit", age: 21, marks: 75 },
    { name: "Riya", age: 19, marks: 90 },
    { name: "Sumon", age: 22, marks: 65 }
];

let sort =students.sort((st1,st2)=>{
      return st2.marks - st1.marks ;
})

console.log(sort);
