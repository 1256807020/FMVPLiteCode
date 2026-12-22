// 文件名：ex-02-round.js   运行：node ex-02-round.js
'use strict';

function roundFixed(n, digits = 2) {
  const f = 10 ** digits;
  // 加 EPSILON 把「略小于」的二进制误差推过临界点
  return (Math.round((n + Number.EPSILON) * f) / f).toFixed(digits);
}

const cases = [1.005, 2.675, 1.45, 0.615, 1.0049];
for (const n of cases) {
  console.log(n, '原 toFixed:', n.toFixed(2), '| roundFixed:', roundFixed(n, 2));
}

// 输出（注意对比）：
// 1.005 原 toFixed: 1.00 | roundFixed: 1.01
// 2.675 原 toFixed: 2.67 | roundFixed: 2.68
// 1.45  原 toFixed: 1.45 | roundFixed: 1.45
// 0.615 原 toFixed: 0.61 | roundFixed: 0.62
// 1.0049 原 toFixed: 1.00 | roundFixed: 1.00