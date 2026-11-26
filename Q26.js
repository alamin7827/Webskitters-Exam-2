let numbers = [10, 20, 30, 20, 40, 10, 50, 30];

let duplicate = numbers.filter((number,index) => {
    return numbers.indexOf(number) !== index;
})

console.log("Diplicate is :",duplicate);
