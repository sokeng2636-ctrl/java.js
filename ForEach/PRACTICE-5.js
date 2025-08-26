// Practice 5: Modify Objects
// Task: Use forEach() to set active: true for all users.
// Expected output:
// [
//   { name: "Alice", active: true },
//   { name: "Bob", active: true },
//   { name: "Charlie", active: true }
// ]

const users = [
  { name: "Alice", active: false },
  { name: "Bob", active: false },
  { name: "Charlie", active: false }
];
users.forEach(user => {
  user.active = true;
  console.log(user);
});

// Your code here