// Practice 4: Sum of Numbers
// Task: Use forEach() to calculate the sum of all numbers.
// Expected output: 100

const numbers = [10, 20, 30, 40];
let total = 0;
numbers.forEach(num =>{
    // //const total =num.numbers.reduce((curr,sum) => curr+sum,0) ;
    // console.log(num.reduce((curr,sum) => curr+sum,0));
    total += num;
});
console.log(total);


// Your code here