// 文件名：pit-03-error-hierarchy.js   运行：node pit-03-error-hierarchy.js
class AppError extends Error {
  constructor(message, status = 500, expose = false) {
    super(message);
    this.name = 'AppError';        // ← 不写这行，name 会是 'Error'
    this.status = status;
    this.expose = expose;
  }
}

class ValidationError extends AppError {
  constructor(message, field) {
    super(message, 400, true);
    this.name = 'ValidationError';
    this.field = field;
  }
}

const e = new ValidationError('slug 已被占用', 'slug');

console.log(e instanceof ValidationError);   // true
console.log(e instanceof AppError);          // true
console.log(e instanceof Error);             // true
console.log(e.name);                         // ValidationError
console.log(e.stack.split('\n')[0]);         // ValidationError: slug 已被占用

console.log(new AppError('数据库连不上').expose);   // false ← 默认不外露