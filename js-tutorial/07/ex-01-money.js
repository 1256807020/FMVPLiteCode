// 文件名：ex-01-money.js   运行：node ex-01-money.js
'use strict';

// ✅ 用字符串解析，完全避开浮点
function toCents(yuan) {
  const s = String(yuan).trim();
  if (!/^-?\d+(\.\d{1,2})?$/.test(s)) throw new Error(`金额格式不对: ${s}`);
  const neg = s.startsWith('-');
  const [int, dec = ''] = s.replace('-', '').split('.');
  const cents = Number(int) * 100 + Number(dec.padEnd(2, '0'));
  return neg ? -cents : cents;
}

function fromCents(cents) {
  const sign = cents < 0 ? '-' : '';
  const abs = Math.abs(cents);
  return `${sign}${Math.floor(abs / 100)}.${String(abs % 100).padStart(2, '0')}`;
}

console.log(toCents('19.99'));    // 1999
console.log(toCents('0.1'));      // 10
console.log(toCents('100'));      // 10000
console.log(toCents('-3.5'));     // -350
console.log(fromCents(1999));     // 19.99
console.log(fromCents(-350));     // -3.50

// 累加 100 次 0.1 元，结果是精确的
let sum = 0;
for (let i = 0; i < 100; i++) sum += toCents('0.1');
console.log('100 次 0.1 元 =', fromCents(sum));   // 10.00