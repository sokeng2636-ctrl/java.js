// Practice 5 – Boolean Transformation
// Task: Use map() to return an array of booleans showing whether each person is an adult (age ≥ 18).
// Expected output: [false, true, true, false]

const ages = [12, 18, 25, 16];
const age = ages.map(num => num >= 18 );
console.log(age);
// Your code here