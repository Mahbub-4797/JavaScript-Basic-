// conditional statements (if, else if, and else) in JavaScript

// conditional statements syntax

/*
if (condition1) {
    // code block
} else if (condition2) {
    // code block
} else {
    // code block
}
*/

// 1. if, else statement

let age = 21;

if (age >= 18) {
    console.log("You are eligible for vote!")
} else {
    console.log("You are not eligible to vote!")
}

// 2. else if statement

let score = 85;

if (score >= 90) {
    console.log("Grade: A")
} else if (score >= 80) {
    console.log("Grade: B")
}
 else if (score >= 60) {
    console.log("Grade: C")
}
 else if (score >= 50) {
    console.log("Grade: D")
}
 else {
    console.log("Grade: F")
}