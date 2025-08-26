// Challenge – Nested Mapping
// Task: Use map() to return an array of average scores for each student.
// Expected output: [90, 83.33...]

const students = [
  { name: "Alice", scores: [80, 90, 100] },
  { name: "Bob", scores: [70, 85, 95] }
  //{name: "sokeng",scores: [70,85,95]}
];
const average = students.map((student) => {
  const sum = student.scores.reduce((total,score)=> total + score,0);
  return (sum / student.scores.length).toFixed(2);
  
});
console.log(average);
// const studentAverages = students.map(student => {
//   const sumOfScores = student.scores.reduce((total, score) => total + score, 0);
//   const averageScore = sumOfScores / student.scores.length;
//   return averageScore;
// });
// const.log(averageScore);

// Your code here