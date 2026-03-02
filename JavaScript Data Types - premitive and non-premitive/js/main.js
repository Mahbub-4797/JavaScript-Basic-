// Data types in JavaScript (Primitive and Non-Primitive)

// Primitive Data types: basic data types & immutable (cannot be changed)

/*
1. String:
    let name = "Mamun";
    name = "Alex";

2. Number: ex-42, 3.14

3. Boolean: true, false

4. Null: Null

    let height = null;  // no value assigned

5. Undefined: not assigned value to variable

    let height;
*/ 

// Non-Premitive Data Types: complex data types, mutable (changeable) and stored as references in memory

/*
1. Object: collection of keys and values pair

    let person = {
    name: "Mahbub",
    age: 20,
    address: "Dhaka"
    }

2. Arrays: Ordered List of values

    let numbers = [1, 2, 3, 4, 5]

3. Function: reusable blocks of code and perform an action 

    function greet() {
    console.log("Hi, I am X")
    }
*/

let obj1 = {
    a: 10
};

let obj2 = obj1;

console.log("The obj2", obj2)

obj2.a = 20;
console.log("2nd time of The obj2 ==>", obj2)
console.log("2nd time of The obj1 ==>", obj1)