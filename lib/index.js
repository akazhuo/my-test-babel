"use strict";

require("core-js/actual/promise");
// 垫片

var m1 = require('./module1.js');
console.log(m1 === null || m1 === void 0 ? void 0 : m1.name);
var a = null,
  b = 1;
console.log(a !== null && a !== void 0 ? a : b);
var promise1 = Promise.resolve(3);
var promise2 = new Promise(function (resolve, reject) {
  return setTimeout(reject, 100, 'foo');
});
var promises = [promise1, promise2];
Promise.allSettled(promises).then(function (results) {
  return results.forEach(function (result) {
    return console.log(result.status);
  });
});