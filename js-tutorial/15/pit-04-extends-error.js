// 文件名：pit-04-extends-error.js   运行：node pit-04-extends-error.js
class HttpError extends Error {}

const e = new HttpError('未登录');
console.log(e.message);          // 未登录
console.log(e.name);             // Error  ← 还是 "Error"，不是 "HttpError"
console.log(e instanceof HttpError, e instanceof Error);   // true true

class HttpError2 extends Error {
  constructor(message, status = 500) {
    super(message);
    this.name = 'HttpError2';    // 手动设
    this.status = status;
  }
}
const e2 = new HttpError2('未登录', 401);
console.log(e2.name, e2.status, e2 instanceof Error);   // HttpError2 401 true