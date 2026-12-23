// 文件名：pit-02-no-cancel.js   运行：node pit-02-no-cancel.js
'use strict';

function debounce(fn, wait) {
  let timer = null;
  const wrapped = (...args) => {
    clearTimeout(timer);
    timer = setTimeout(() => { timer = null; fn(...args); }, wait);
  };
  wrapped.cancel = () => { clearTimeout(timer); timer = null; };   // ← 必须提供
  return wrapped;
}

const save = debounce((v) => console.log('真的保存了:', v), 30);
save('草稿A');                       // 用户打完字
console.log('组件卸载了（没调 cancel）');
// 组件卸载了（没调 cancel）
// 真的保存了: 草稿A          ← 卸载之后还是发出去了

setTimeout(() => {
  console.log('--- 卸载时调 cancel ---');
  const save2 = debounce((v) => console.log('不该出现:', v), 30);
  save2('草稿B');
  save2.cancel();
}, 60);
// --- 卸载时调 cancel ---