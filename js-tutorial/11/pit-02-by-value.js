// 文件名：pit-02-by-value.js   运行：node pit-02-by-value.js
const a = { x: 1 };

function reassign(o) { o = { x: 2 }; }      // 换了个新对象，外部毫无影响
function mutate(o) { o.x = 2; }             // 改的是同一个对象

reassign(a);
console.log(a.x);    // 1
mutate(a);
console.log(a.x);    // 2