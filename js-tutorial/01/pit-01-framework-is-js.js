// 文件名：pit-01-framework-is-js.js   运行：node pit-01-framework-is-js.js
// React 判断"状态有没有变"，本质就是 Object.is
console.log(Object.is({}, {}));        // false —— 两个不同对象
console.log(Object.is(NaN, NaN));      // true  —— 所以 setState(NaN) 不会重复渲染
console.log(Object.is(0, -0));         // false —— 这个细节 React 也认

// Lite 里 Zustand 的 set() 也是这个判断：返回同一个引用 = 不通知订阅者
const state = { user: null };
const next = { user: null };
console.log(Object.is(state, next), state.user === next.user);   // false true