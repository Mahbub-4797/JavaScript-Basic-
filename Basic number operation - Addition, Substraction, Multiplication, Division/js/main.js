// Basic number operation - Addition, Substraction, Multiplication, Division

// 1. Addition (+)

let a = 15, b = 5;

let sum = a + b;

console.log(`The sum of ${a} and {b} is: ${sum}`);

// practical example

let product1 = 20.995236;
let product2 = 10.50;

let totalPrice = product1 + product2;

console.log("Total price:", totalPrice.toFixed(3))

// 2. Substraction (-)

let difference = a - b;

console.log("Substraction:", difference);

// practical example of substraction 
let budget = 100;
let expence = 45.25;
let remining = budget - expence;
console.log("The remining amount is:", remining);


// 3. Multiplication (*)

let product = a * b;

console.log("The product is:", product)

// practical example of Multiplication

let length = 5;  // in meters
let width = 3;  // in meters

let area = length * width;

console.log(`Area of rectangle is: ${area} squar meters.`);

// 4. Division (/)

let quotient = a / b;

console.log("The quatient is:", quotient);

// practical example of Division
let totalBill = 120;
let numberOfFriends = 4;

let share = totalBill / numberOfFriends;

console.log("Each friend pays: $", share);

// Combining Operations

let x = 10, y = 5, z = 2;

const result = (x + y) * (x / z);

console.log("The result is:", result)