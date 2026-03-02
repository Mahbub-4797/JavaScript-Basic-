// Combining, slicing, and joining arrays - concat(), slice(), join()

// 1. concat():     combine arrays 

const arr1 = [1, 2];
const arr2 = [3, 4];

const combineArr = arr1.concat(arr2);
const combineArr2 = arr2.concat(arr1);
console.log(combineArr)
console.log(combineArr2)

// 2. slice()

const animals = ["Lion", "Tiger", "Bear", "Elephent"];

const subset = animals.slice(1, 3);

console.log(subset);

const numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9];    // [3, 4, 5, 6]

const newNumbers = numbers.slice(2, 6);

console.log(newNumbers);


// 3. join()

const words = ["Hello", "World"];
const sentence = words.join(" ");

console.log(sentence)