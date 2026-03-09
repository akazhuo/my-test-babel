import 'core-js/actual/promise'; // 垫片

const m1 = require('./module1.js');
console.log(m1?.name);

let a = null,
  b = 1;
console.log(a ?? b);

const promise1 = Promise.resolve(3);
const promise2 = new Promise((resolve, reject) =>
  setTimeout(reject, 100, 'foo'),
);
const promises = [promise1, promise2];

Promise.allSettled(promises).then((results) =>
  results.forEach((result) => console.log(result.status)),
);
