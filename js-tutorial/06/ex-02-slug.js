// 文件名：ex-02-slug.js   运行：node ex-02-slug.js
'use strict';

function toSlug(input) {
  return String(input)
    .trim()
    .toLowerCase()
    .replace(/['"]/g, '')
    .replace(/[^\p{Letter}\p{Number}]+/gu, '-')   // 保留各国文字与数字
    .replace(/^-+|-+$/g, '');
}

const cases = [
  'Hello World',
  '  FMVP  Club  ',
  '湖人 vs 凯尔特人',
  "LeBron's 40000 Points!",
  'a__b--c',
];

for (const c of cases) console.log(JSON.stringify(c), '->', toSlug(c));

// 输出：
// "Hello World" -> hello-world
// "  FMVP  Club  " -> fmvp-club
// "湖人 vs 凯尔特人" -> 湖人-vs-凯尔特人
// "LeBron's 40000 Points!" -> lebrons-40000-points
// "a__b--c" -> a-b-c