// Practical Project - Create a Calculator Object and Apply Properties & Methods

/* 
Problem:
Create a calculator object with method:

=> add(a, b) that returns the sum of two numbers.
=> substrct(a, b) that returns the difference.
=> multiply(a, b) that returns the product.
=> divide(a, b) that returns the quotient (handle division by zero)
*/

const calculator = {
    add: function (a, b) {
        return a + b;
    },
    subtract: function (a, b) {
        return (a - b);
    },
    multiply: function (a, b) {
        return a * b;
    },
    divide: function (a, b) {
        if (b === 0) {
            return "Error: Cannot divide by zero"
        }
        return (a / b);
    }
}

// test the calculator
console.log("Addition result:", calculator.add(100, 5));
console.log("Subtract result:",calculator.subtract(20, 5));
console.log("Multiplication result:",calculator.multiply(25, 4));
console.log("Division result:",calculator.divide(25, 5));
console.log(calculator.divide(30, 0));