// Practice 3: Log with Index
// Task: Use forEach() to log each fruit with its index.
// Expected Output: 
//  Index 0: apple
//  Index 1: banana
//  Index 2: cherry
const fruits = ["apple", "banana", "cherry"];
const index = fruits.forEach((fruit,index)=>{
    console.log(`Index ${index}:  ${fruit}`);
});
// Your code here