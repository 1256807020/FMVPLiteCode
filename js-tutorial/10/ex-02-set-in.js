// 文件名：ex-02-set-in.js   运行：node ex-02-set-in.js
'use strict';

function setIn(obj, path, value) {
  const [head, ...rest] = path;
  if (head === undefined) return value;
  // 数组必须用 [...] 复制，`{...arr}` 会把数组变成 {"0":…,"1":…} 的普通对象
  const base = Array.isArray(obj) ? [...obj] : { ...obj };
  const child = obj?.[head];
  base[head] = rest.length ? setIn(child ?? {}, rest, value) : value;
  return base;
}

const page = {
  slug: 'home',
  blocks: [
    { type: 'hero', visible: true },
    { type: 'products', visible: true },
  ],
};

const next1 = setIn(page, ['blocks', 1, 'visible'], false);
const next2 = setIn(page, ['seo', 'title'], '首页');

console.log(JSON.stringify(next1.blocks));   // [{"type":"hero","visible":true},{"type":"products","visible":false}]
console.log(JSON.stringify(next2.seo));      // {"title":"首页"}
console.log(JSON.stringify(page.blocks));    // 原数据仍是 true,true
console.log(page.seo);                       // undefined —— 原对象没被塞进 seo