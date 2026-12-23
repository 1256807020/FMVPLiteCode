// 文件名：pit-03-spread-order.js   运行：node pit-03-spread-order.js
const base = { theme: 'light', size: 'md' };
const override = { theme: 'dark' };

console.log({ ...base, ...override });   // { theme: 'dark', size: 'md' }   后面的赢
console.log({ ...override, ...base });   // { theme: 'light', size: 'md' }  顺序反了，默认值反把配置盖掉

const { a, ...rest } = { a: 1, b: 2, c: 3 };
console.log(a, rest);                    // 1 { b: 2, c: 3 }

// rest 必须在最后，否则是语法错误
// const { ...rest2, a: x } = { a: 1 };  // SyntaxError: Rest element must be last element