// 文件名：pit-03-constructor-return.js   运行：node pit-03-constructor-return.js
function A() { this.x = 1; return { y: 2 }; }      // 返回对象 → 覆盖 this
function B() { this.x = 1; return 42; }            // 返回原始值 → 忽略，还是 this

console.log(new A());        // { y: 2 }   —— x 没了
console.log(new B());        // B { x: 1 } —— 正常

// class 里没这个坑：constructor 返回对象同样会覆盖，但别这么写
class C { constructor() { this.x = 1; } }
console.log(new C());        // C { x: 1 }