// Practice 3: Filter Strings
// Task: Keep only the fruits that have more than 5 letters.
// Expected output: ["banana", "cherry"]

const fruits = ["apple", "banana", "cherry", "date", "kiwi"];
const letter = fruits.filter(fruit => fruit.length > 5);
console.log(letter);
// Your code here