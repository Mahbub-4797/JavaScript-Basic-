// Using this Keyword Inside Method

const person = {
    firstName: "Mahbub",
    lastName: "Hossain",
    fullName: function () {
        return `${this.firstName} ${this.lastName}`
    },
    introduce: function () {
        console.log(`Hi, I am ${this.fullName()}.`)
    }
}

console.log(person.fullName());
person.introduce();