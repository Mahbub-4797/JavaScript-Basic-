// Number method - toFixed(), parsenInt(), parseFloat()

// 1. toFixed()

const price = 150.987623378244;

const fixedThisNumber = price.toFixed(3);

console.log("Fixed this number:", fixedThisNumber)

// 2. parseInt() convert a string to a number or decimal point to integer

const str1 = "42";
const str2 = "abcd42";
const str3 = "45abcd";

console.log(parseInt(str1))
console.log(parseInt(str2))
console.log(parseInt(str3))

// using the radix parameter
// Binary (base 2) to decimal (basse 10)

const binaryNumber = "10101"
console.log("The decimal number is:", parseInt(binaryNumber, 2))

// Hexadecimal (base 10) to decimal (base 10)

const hexadecimalNumber = "F";
const hexadecimalNumber2 = "AE5";
console.log("The decimal number is:", parseInt(hexadecimalNumber, 16))
console.log(parseInt(hexadecimalNumber2, 16))

// 3. parseFloat(); convert astring to a decimal number

const srt4 = "3.1416"
console.log(parseInt(srt4))
console.log(parseFloat(srt4))

const productPrice1 = "5.99"
const productPrice2 = "4.58"

const totalPrice = parseFloat(productPrice1) + parseFloat(productPrice2);

console.log("Total price:", totalPrice)