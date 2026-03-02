// Controlling Loops with break and continue with Practical Project

// stop when a number equals 7
for (let i = 1; i <= 10; i++) {
    if (i === 7) break;
    console.log(i)
}

// skip when a number equals 7
for (let i = 1; i <= 10; i++) {
    if (i === 7) continue;
    console.log(i)
}

// Real world Practical Example
// 1. Scenario: Find the first even number in an array

const numbers = [1, 3, 5, 8, 10];

for (let number of numbers) {
    if(number % 2 === 0) {
        console.log(`The first even number is: ${number}`);
        break;
    }
}

// 2. Senario: Skip processing invalid data in an array

const data = [10, "invalid", 30, "invalid", 50]     // 10, 30, 50

for (let item of data) {
    if (typeof item !== "number")
    continue;
    console.log(item);
}