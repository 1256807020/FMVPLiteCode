// 文件名：pit-04-break-cleanup.js   运行：node pit-04-break-cleanup.js
function* withCleanup() {
  try {
    yield 1;
    yield 2;
    yield 3;
  } finally {
    console.log('清理：释放连接');
  }
}

for (const v of withCleanup()) {
  console.log('拿到', v);
  if (v === 1) break;              // break 会调用迭代器的 return()
}
// 拿到 1
// 清理：释放连接

// 提前 return（函数返回）也一样会触发
function takeOne() {
  for (const v of withCleanup()) return v;
}
console.log('取到:', takeOne());
// 清理：释放连接
// 取到: 1