// 文件名：pit-02-prototype-vs-__proto__.js   运行：node pit-02-prototype-vs-__proto__.js
function User(name) { this.name = name; }
User.prototype.role = 'user';

const a = new User('A');
const b = new User('B');

console.log(a.role, b.role);        // user user  —— 都从原型上读到

User.prototype.role = 'admin';      // 改原型
console.log(a.role, b.role);        // admin admin —— 两个实例都变了

a.__proto__ = { role: 'guest' };    // 只改 a 自己的原型指针
console.log(a.role, b.role);        // guest admin
console.log(Object.getPrototypeOf(a) === User.prototype);   // false