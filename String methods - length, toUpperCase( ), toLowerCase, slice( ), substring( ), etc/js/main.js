// String methods : length, toUpperCase(), toLowerCase, slice(), substring(), etc

// 1. how to calculate a length of a String

const paragraph = `Paragraph writing in English involves grouping sentences around a single main idea, structured with a topic sentence (main point), supporting sentences (details, examples, evidence), and often a concluding sentence`;

console.log("The length of the paragraph is:", paragraph.length)

// 2. Upercase & Lowercase of a text

let greeting = "Hello, Developers!"

// TODO: "HELLO, DEVELOPERS!"
const makeUpercase = greeting.toUpperCase();
console.log(makeUpercase);

// TODO: "hello, developers!
const makeLowerCase = greeting.toLowerCase();
console.log(makeLowerCase);

// 3. slice() methods (Extract a part of String)

let phrase = "Welcome to JavaScript!"   // JavaScripts

console.log(phrase.slice(0, 7));
console.log(phrase.slice(11, -1));

// 4. substring() methods (Extract a part of String and not accept negative)

const subText = phrase.substring(11, 23);
console.log("Substring:", subText)

// 5. trim() methods

let word = "      Coding!            ";

const trimWord = word.trim();

console.log(trimWord)

// combined methods apply

const combineMethods = word.trim().toUpperCase();   //CODING!

console.log(combineMethods);