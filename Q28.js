let students = [
    { name: "Rahul", marks: 85 },
    { name: "Amit", marks: 35 },
    { name: "Riya", marks: 92 },
    { name: "Sumon", marks: 25 },
    { name: "Priya", marks: 78 },
    { name: "Arjun", marks: 38 },
    { name: "Neha", marks: 45 },
    { name: "Rohit", marks: 32 },
    { name: "Sneha", marks: 96 },
    { name: "Karan", marks: 60 }
];

let passStudents = students.filter((student) => student.marks >=40)

console.log(passStudents);
