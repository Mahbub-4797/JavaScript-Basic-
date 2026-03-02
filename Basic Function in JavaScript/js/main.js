// Function in JavaScript

// how to define a function 

/*
function functionName (parameters) {
    logic or coce
}
*/

function greet () {
    console.log("Hi, there!")
}

// call the function

greet();
greet();
greet();

// with parameters

function greetUser (name) {
    console.log(`Hello, ${name}! How can I help you?`)
}

greetUser("Mahbub")
greetUser("Mr. X")

// parameters and return values
/*
parameters => input values
return values => output
*/

// make a function to add two values

function addNumbers (num1, num2) {
    return num1 + num2;
}

const result = addNumbers(5, 10)

console.log("The result is:", result)

const result2 = addNumbers(105, 971)
console.log(result2)