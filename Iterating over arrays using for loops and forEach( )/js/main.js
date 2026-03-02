// Iterating over arrays using for loops and forEach()

const fruits = ["Apple", "Banana", "Cherry"];

for (let i = 0; i < fruits.length; i++) {
    console.log(fruits[i]);
}

// using forEach 

console.log("Below is an example of forEach----")

fruits.forEach((fruit) => {
    console.log(fruit)
})


// using app 
console.log("Using map---")

fruits.map((fruit) => {
    console.log(fruit)
})