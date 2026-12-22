// 文件名：pit-02-new-required.js   运行：node pit-02-new-required.js
function OldStyle() { this.x = 1; }
console.log(OldStyle.call({}));        // { x: 1 }  普通函数能这么用

class NewStyle { constructor() { this.x = 1; } }
try {
  NewStyle();                          // ❌
} catch (e) {
  console.log(e.constructor.name, '-', e.message);
  // TypeError - Class constructor NewStyle cannot be invoked without 'new'
}