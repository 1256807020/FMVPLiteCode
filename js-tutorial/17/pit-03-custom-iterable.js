// 文件名：pit-03-custom-iterable.js   运行：node pit-03-custom-iterable.js
class Range {
  constructor(start, end) { this.start = start; this.end = end; }

  *[Symbol.iterator]() {                 // 生成器函数天然返回迭代器
    for (let i = this.start; i <= this.end; i++) yield i;
  }
}

console.log([...new Range(1, 4)]);       // [ 1, 2, 3, 4 ]
for (const n of new Range(1, 3)) process.stdout.write(n + ' ');
console.log();

// 手写迭代器（不用生成器）必须实现 next()
class Countdown {
  constructor(from) { this.current = from; }
  [Symbol.iterator]() {
    const self = this;
    return {
      next() {
        return self.current > 0
          ? { value: self.current--, done: false }
          : { value: undefined, done: true };
      },
    };
  }
}
console.log([...new Countdown(3)]);      // [ 3, 2, 1 ]