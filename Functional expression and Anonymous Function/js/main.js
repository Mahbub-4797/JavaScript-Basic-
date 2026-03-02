// Functional expression and Anonymous Function 

// Functional expression : assign a function in a variable

const difference = (a, b) => a - b;

const result3 = difference(10, 2)

console.log("The result3 is:", result3)


// Anonymous function ina callback (no name)

const friends = ["Alex", "Jhon", "Tom", "Bob"];

friends.forEach((friend) => console.log(`Welcome, ${friend}!`))