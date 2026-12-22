// 文件名：pit-04-strict-this.js   运行：node pit-04-strict-this.js
'use strict';

function whoAmI() { return this; }

console.log(whoAmI());            // undefined —— 严格模式
console.log(whoAmI.call(null));   // null      —— 严格模式原样保留
console.log(whoAmI.call('x'));    // x         —— 原始值不被包装成对象

// 去掉文件顶部的 'use strict'，同样三行会得到：
// 全局对象 / 全局对象 / String{'x'}（包装对象）