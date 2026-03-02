// Creating Objects with Properties and Method

// create a new object fpr a student

const student = {
    name: "Mamun",
    age: 23,
    subjects: ["Math", "Physics", "Chemistry", "ICT", "English", "Bangla"],
    greet: function () {
        console.log(`Hello, This is ${this.name}! Nice to meet you.`)
    }
}

student.greet();