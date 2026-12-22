// 文件名：ex-01-app-error.js   运行：node ex-01-app-error.js
'use strict';

class AppError extends Error {
  constructor(message, { code = 500, expose = false, cause } = {}) {
    super(message, { cause });
    this.name = this.constructor.name;   // 子类名自动正确
    this.code = code;
    this.expose = expose;                // 是否可以把 message 直接给用户看
  }
}

class ValidationError extends AppError {
  constructor(message, fields = {}) {
    super(message, { code: 400, expose: true });
    this.fields = fields;
  }
}

class NotFoundError extends AppError {
  constructor(what = '资源') {
    super(`${what}不存在`, { code: 404, expose: true });
  }
}

function handle(err) {
  // 这正是 lib/api-errors.ts 的思路：能暴露的给用户，不能暴露的只给固定文案
  if (err instanceof AppError) {
    return { status: err.code, body: { message: err.expose ? err.message : '服务器开小差了' } };
  }
  return { status: 500, body: { message: '服务器开小差了' } };
}

console.log(handle(new ValidationError('邮箱格式不对', { email: '无效' })));
// { status: 400, body: { message: '邮箱格式不对' } }
console.log(handle(new NotFoundError('产品')));
// { status: 404, body: { message: '产品不存在' } }
console.log(handle(new Error('SELECT * FROM "User" 报错：relation 不存在')));
// { status: 500, body: { message: '服务器开小差了' } }

const e = new NotFoundError('文章');
console.log(e.name, e instanceof AppError, e instanceof Error);   // NotFoundError true true