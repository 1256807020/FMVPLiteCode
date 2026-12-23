// 文件名：ex-02-paginate.js   运行：node ex-02-paginate.js
'use strict';

// 模拟 Lite 的分页接口：/api/v1/products?page=1&size=3
const DB = Array.from({ length: 8 }, (_, i) => ({ id: `p${i + 1}`, name: `产品${i + 1}` }));
async function fetchPage({ page, size }) {
  const start = (page - 1) * size;
  const items = DB.slice(start, start + size);
  return { items, total: DB.length, page, size };
}

async function* paginate(size = 3) {
  let page = 1;
  let fetched = 0;
  while (true) {
    const { items, total } = await fetchPage({ page, size });
    if (items.length === 0) return;
    yield items;
    fetched += items.length;
    if (fetched >= total) return;    // 拿够了就停，别多请求一次
    page++;
  }
}

(async () => {
  for await (const items of paginate(3)) {
    console.log(items.map((p) => p.name).join(', '));
  }
  // 产品1, 产品2, 产品3
  // 产品4, 产品5, 产品6
  // 产品7, 产品8
})();