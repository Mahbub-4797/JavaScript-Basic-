// Using Math object for complex operations : Math.round(), Math.random(), Math.max()

// 1. Math.round{} to make a floating number to a nearest integer

const number1 = 4.9;
const number2 = 4.4;

console.log("Round value of ${number1} is:", Math.round(number1))
console.log("Round value of ${number2} is:", Math.round(number2))
console.log("The amount is:", Math.ceil(number2));      // convert to uper number

// 2. Math.round() to generate a random number between 0 and 1

let randomNumber = Math.random();    // between 0 and 1

console.log("The random number is:", randomNumber);

// generate a random number between 1 and 10;

const randomNumberBetween10 = Math.floor(Math.random() * 100) + 1;

console.log("The random number 1 to 10 is:", randomNumberBetween10)

// 3. Math.max() returns the largest value of a set of numbers
const num1 = 5;
const num2 = 10;
const num3 = 13;

const maxNumber = Math.max(num1, num2, num3);

console.log("The largest number is:", maxNumber);

const numbers = [23, 86, 52, 39, 95];
const largestNumber = Math.max(...numbers);     // spread operator
console.log("The big number is:", largestNumber)