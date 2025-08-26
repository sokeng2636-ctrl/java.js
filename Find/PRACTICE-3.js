// Practice 3 – Find an Object
// Task: Find the object with the name 'banana'.
// Expected Output: { name: 'banana', color: 'yellow' }

const fruits = [
  { name: 'apple', color: 'red' },
  { name: 'banana', color: 'yellow' },
  { name: 'cherry', color: 'red' }
];
const names = fruits.find(fruit => fruit.name === 'banana');
console.log(names);

// Your code here
