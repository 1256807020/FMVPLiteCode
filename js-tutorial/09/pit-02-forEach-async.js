// 文件名：pit-02-forEach-async.js   运行：node pit-02-forEach-async.js
const ids = [1, 2, 3];

async function fakeFetch(id) {
  return new Promise((r) => setTimeout(() => r(`结果${id}`), 10));
}

async function wrong() {
  const out = [];
  ids.forEach(async (id) => {
    out.push(await fakeFetch(id));   // forEach 不认 async，立刻进入下一个
  });
  console.log('forEach 之后立刻读:', out.length);   // 0
  await new Promise((r) => setTimeout(r, 50));
  console.log('等 50ms 后:', out.length);           // 3
}

async function right() {
  const out = [];
  for (const id of ids) out.push(await fakeFetch(id));   // 顺序执行
  console.log('for...of:', out);                        // [ '结果1', '结果2', '结果3' ]
}

wrong().then(right);