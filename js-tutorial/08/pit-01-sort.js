// 文件名：pit-01-sort.js   运行：node pit-01-sort.js
const prices = [1200, 98, 300, 5000];

console.log([...prices].sort());                  // [ 1200, 300, 5000, 98 ]
console.log([...prices].sort((a, b) => a - b));   // [ 98, 300, 1200, 5000 ]
console.log([...prices].sort((a, b) => b - a));   // [ 5000, 1200, 300, 98 ]