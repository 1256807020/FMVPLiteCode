// 文件名：pit-04-arguments.js   运行：node pit-04-arguments.js
function normal() {
  console.log(Array.isArray(arguments), arguments.length);   // false 3
  console.log([...arguments]);                              // [ 1, 2, 3 ]
}

const arrow = () => {
  try { console.log(arguments); }
  catch (e) { console.log('箭头函数里没有 arguments:', e.constructor.name); }
};

normal(1, 2, 3);
arrow(1, 2, 3);