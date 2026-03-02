// Introduction to loop in JavaScript - for, while, do-while

// 1. for loop

/*
for (initialization; condition; increment/decrement) {
    code here
}

*/

for (let i = 1; i <= 20; i++) {
    console.log(i);
}

// 2. while loop 

/* 
initialization 

while (condition) {
    - logic/code
    - increment/decrement
}
*/

console.log("Below is while condition:")
let count = 1;

while (count <= 5) {
    console.log(count);
    count++;
}

// 3. do...while loop

/* 
do {
    code here
} while (condition)

*/

let password;

do {
    password = prompt("Enter your password:")
} while (password !== "12345")

console.log("Access granted" + password)