let total = 0;
let highest = 0;
let lowest = 100;
let pass = 0;

for (let i = 1; i <= 10; i++) {
    let marks = Math.floor(Math.random() * 101);
    console.log("Student", i, "Marks:", marks);
    total += marks;

    if (marks > highest) {
        highest = marks;
    }

    if (marks < lowest) {
        lowest = marks;
    }

    if (marks >= 40) {
        pass +=1;
        
    }
}

let average = total / 10;

console.log("Total Marks:", total);
console.log("Average:", average);
console.log("Highest Marks:", highest);
console.log("Lowest Marks:", lowest);
console.log("Number of Pass:", pass);