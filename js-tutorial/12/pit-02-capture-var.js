// 文件名：pit-02-capture-var.js   运行：node pit-02-capture-var.js
function counterFactory() {
  let n = 0;
  return {
    inc: () => ++n,
    get: () => n,
  };
}

const c1 = counterFactory();
const c2 = counterFactory();
c1.inc(); c1.inc(); c2.inc();

console.log(c1.get(), c2.get());   // 2 1  —— 每次调用工厂都有一份新的 n
console.log(c1.get === c2.get);    // false —— 两个不同的函数实例