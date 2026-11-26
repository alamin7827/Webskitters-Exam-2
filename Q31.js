let employees = [
    { name: "Rahul", age: 25, department: "IT" },
    { name: "Amit", age: 28, department: "HR" },
    { name: "Riya", age: 24, department: "IT" },
    { name: "Sumon", age: 30, department: "Finance" },
    { name: "Priya", age: 26, department: "HR" },
    { name: "Arjun", age: 27, department: "IT" },
    { name: "Neha", age: 29, department: "Finance" },
    { name: "Rohit", age: 23, department: "IT" }
];

let result = employees.filter((employee) => {
    return employee.department === "IT";
});

console.log(result);