// Practice 2: Convert to Strings
// Task: Convert each number into a string with " USD" added.
// Expected output: ["10 USD", "20 USD", "30 USD"]

const numbers = [10, 20, 30];
// const convert = numbers.map(num =>{
//     return `${numbers}: ${USD}`;
// });
const convert = numbers.map(num=> num.toString() + 'USD');
console.log(convert);

// Your code here