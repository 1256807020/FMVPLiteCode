// 文件名：pit-01-default-param.js   运行：node pit-01-default-param.js
function pageQuery({ page = 1, size = 20, keyword = '' } = {}) {
  return { page, size, keyword };
}

console.log(pageQuery());                       // { page: 1, size: 20, keyword: '' }
console.log(pageQuery({ page: undefined }));    // { page: 1, size: 20, keyword: '' }  默认生效
console.log(pageQuery({ page: null }));         // { page: null, size: 20, keyword: '' } ❌ null 不触发默认值
console.log(pageQuery({ size: 0 }));            // { page: 1, size: 0, keyword: '' }    0 也不触发
console.log(pageQuery({ keyword: '' }));        // { page: 1, size: 20, keyword: '' }