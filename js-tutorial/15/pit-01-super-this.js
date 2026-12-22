// 文件名：pit-01-super-this.js   运行：node pit-01-super-this.js
class Base {
  constructor() { this.kind = 'base'; }
}

class Bad extends Base {
  constructor() {
    this.name = 'x';        // ❌ 子类构造里 this 还没初始化
    super();
  }
}

try {
  new Bad();
} catch (e) {
  console.log(e.constructor.name, '-', e.message);
  // ReferenceError - Must call super constructor in the derived class before accessing 'this'
}

class Good extends Base {
  constructor(name) {
    super();                // 必须先调
    this.name = name;
  }
}
console.log(new Good('ok'));   // Good { kind: 'base', name: 'ok' }