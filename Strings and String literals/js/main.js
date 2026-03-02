// Declaring Strings and String Literals

// 1. What are strings; (text and message)

let text1 = 'Hello, Mahbub';     // single quation

let text2 = "Hello, Mahbub";     // double quation

let text3 = `Hello, Mahbub`;

console.log(text1);
console.log(text2);
console.log(text3);

// 2. Greeting X
let person1 = "Alex";
let person2 = "Mark";

let greetPeople = `Hello, Mr. ${person1}! How are you?`;

console.log(greetPeople)

// 3. Escape Characters    (handling special character)

// She said, "JavaScript is Fun"
let escapeText = "She said, \"JavaScript is Fun!\"";

console.log(escapeText);

// 4. Multiline Strings

let multiline = `This is a multiline paragraph.`;
let poem = `

"Still I Rise" by Maya Angelou 😇
You may write me down in history
With your bitter, 🍔 twisted lies,
You may 🍉 trod me in the very dirt
But still, like dust, 🥛 I'll rise. 

`;

console.log(multiline);
console.log(poem);