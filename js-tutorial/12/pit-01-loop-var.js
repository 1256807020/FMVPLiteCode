// 文件名：pit-01-loop-var.js   运行：node pit-01-loop-var.js
const out1 = [];
for (var i = 0; i < 3; i++) {
  setTimeout(() => out1.push(i), 0);
}

const out2 = [];
for (let j = 0; j < 3; j++) {
  setTimeout(() => out2.push(j), 0);
}

setTimeout(() => {
  console.log('var:', out1);   // var: [ 3, 3, 3 ]
  console.log('let:', out2);   // let: [ 0, 1, 2 ]
}, 20);