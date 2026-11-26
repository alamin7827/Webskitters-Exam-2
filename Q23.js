let users = [
    { name: "Rahul", status: "active" },
    { name: "Amit", status: "inactive" },
    { name: "Sumon", status: "active" },
    { name: "Rohit", status: "inactive" },
    { name: "Arjun", status: "active" },
    { name: "Vikash", status: "active" }
];

let activeUser = users.filter((user) => user.status == "active");

console.log(activeUser);
