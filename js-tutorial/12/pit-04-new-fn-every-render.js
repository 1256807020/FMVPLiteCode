// 文件名：pit-04-new-fn-every-render.js   运行：node pit-04-new-fn-every-render.js
// 用普通函数模拟"每次渲染新建一个函数"
function createHandler(label) {
  return () => label;          // 每次调用返回新函数
}

const h1 = createHandler('save');
const h2 = createHandler('save');
console.log(h1 === h2);        // false —— 内容一样，引用不同
console.log(h1(), h2());       // save save

// 依赖数组里放 h1，React 每次渲染都认为"依赖变了" → 重新执行 effect → 再渲染 → 循环