// 文件名：ex-01-error-envelope.js   运行：node ex-01-error-envelope.js
'use strict';

class AppError extends Error {
  constructor(message, status = 500, expose = false) {
    super(message);
    this.name = 'AppError';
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

// 和 types/response.ts 同形：code / data / message / timestamp，成功码是 0
const ok = (data) => ({ code: 0, data, message: 'ok', timestamp: new Date(0).toISOString() });
const fail = (code, message) => ({ code, data: null, message, timestamp: new Date(0).toISOString() });

function toResponse(err) {
  if (err instanceof AppError) {
    // 只有 expose 的 message 才能见用户，否则一律模糊化
    const msg = err.expose ? err.message : '服务器内部错误';
    return fail(err.status * 100, msg);
  }
  return fail(50000, '服务器内部错误');
}

console.log(JSON.stringify(toResponse(new ValidationError('slug 已被占用', 'slug'))));
// {"code":40000,"data":null,"message":"slug 已被占用","timestamp":"1970-01-01T00:00:00.000Z"}
console.log(JSON.stringify(toResponse(new AppError('数据库连不上'))));
// {"code":50000,"data":null,"message":"服务器内部错误","timestamp":"1970-01-01T00:00:00.000Z"}
console.log(JSON.stringify(toResponse(new Error('boom'))));
// {"code":50000,"data":null,"message":"服务器内部错误","timestamp":"1970-01-01T00:00:00.000Z"}
console.log(JSON.stringify(ok({ id: 1 })));
// {"code":0,"data":{"id":1},"message":"ok","timestamp":"1970-01-01T00:00:00.000Z"}