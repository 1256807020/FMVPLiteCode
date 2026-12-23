// 文件名：pit-04-interleave.js   运行：node pit-04-interleave.js
async function f() {
  console.log('f start');
  await 1;
  console.log('f after await');
  await 2;
  console.log('f end');
}
function g() {
  console.log('g start');
  return Promise.resolve()
    .then(() => console.log('g then1'))
    .then(() => console.log('g then2'));
}
f(); g(); console.log('sync end');
// f start
// g start
// sync end
// f after await
// g then1
// f end
// g then2