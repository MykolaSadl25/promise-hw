// // 1
// const delay = (ms) => {
//   return new Promise((resolve) => {
//     setTimeout(() => {
//       resolve(ms);
//     }, ms);
//   });
// };

// const logger = (time) => console.log(`Resolved after ${time}ms`);

// // Виклич функції для перевірки
// delay(2000).then(logger); // Resolved after 2000ms
// delay(1000).then(logger); // Resolved after 1000ms
// delay(1500).then(logger); // Resolved after 1500ms

// // 2

// const users = [
//   { name: "Mango", active: true },
//   { name: "Poly", active: false },
//   { name: "Ajax", active: true },
//   { name: "Lux", active: false },
// ];

// const toggleUserState = (allUsers, userName) => {
// const updatedUsers = allUsers.map((user) =>user.name === userName ? { ...user, active: !user.active } : user,);
// return new Promise((res) => {
//     if (res) {
//         res(updatedUsers)
//     }
// })
// };
// const logger2 = (updatedUsers) => console.table(updatedUsers);


// /*
//  * Зараз працює так
//  */
// // toggleUserState(users, "Mango", logger2);
// // toggleUserState(users, "Lux", logger2);
// /*
// //  * Повинно працювати так
//  */
// toggleUserState(users, "Mango").then(logger2);
// toggleUserState(users, "Lux").then(logger2);


// const randomIntegerFromInterval = (min, max) => {
//   return Math.floor(Math.random() * (max - min + 1) + min);
// };
// const makeTransaction = (transaction) => {
//   const delay = randomIntegerFromInterval(200, 500);
//   return new Promise((onSuccess, onError) => {
//     setTimeout(() => {
//     const canProcess = Math.random() > 0.3;

//     if (canProcess) {
//       onSuccess({id:transaction.id, delay:delay});
//     } else {
//       onError(transaction.id);
//     }
//   }, delay);
//   })
// };

// const logSuccess = (id, time) => {
//   console.log(`Transaction ${id} processed in ${time}ms`);
// };

// const logError = id => {
//   console.warn(`Error processing transaction ${id}. Please try again later.`);
// };

/*
 * Працює так
 */
// makeTransaction({ id: 70, amount: 150 }, logSuccess, logError);
// makeTransaction({ id: 71, amount: 230 }, logSuccess, logError);
// makeTransaction({ id: 72, amount: 75 }, logSuccess, logError);
// makeTransaction({ id: 73, amount: 100 }, logSuccess, logError);
/*
 * Повинно працювати так
 */
// makeTransaction({ id: 70, amount: 150 })
//   .then(({ id, delay }) =>logSuccess(id, delay))
//   .catch(logError);

// makeTransaction({ id: 71, amount: 230 })
//   .then(({ id, delay }) =>logSuccess(id, delay))
//   .catch(logError);

// makeTransaction({ id: 72, amount: 75 })
//   .then(({ id, delay }) =>logSuccess(id, delay))
//   .catch(logError);

// makeTransaction({ id: 73, amount: 100 })
//   .then(({ id, delay }) =>logSuccess(id, delay))
//   .catch(logError);


function randomDelay() {
  return Math.floor(Math.random() * (5000 - 1000) + 1000);
}

// console.log(randomDelay());

function delayedPromise(text, delay) {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(text);
    }, delay);
  });
}

const delay1 = randomDelay();
const delay2 = randomDelay();
const delay3 = randomDelay();
const delay4 = randomDelay();
const delay5 = randomDelay();

const promise1 = delayedPromise(
  `Promise1 виконався з затримкою ${delay1}`,
  delay1,
);
const promise2 = delayedPromise(
  `Promise2 виконався з затримкою ${delay2}`,
  delay2,
);
const promise3 = delayedPromise(
  `Promise3 виконався з затримкою ${delay3}`,
  delay3,
);
const promise4 = delayedPromise(
  `Promise4 виконався з затримкою ${delay4}`,
  delay4,
);
const promise5 = delayedPromise(
  `Promise5 виконався з затримкою ${delay5}`,
  delay5,
);

Promise.all([promise1, promise2, promise3, promise4, promise5]).then((res) =>
  console.log(res),
);
Promise.race([promise1, promise2, promise3, promise4, promise5]).then((res) =>
  console.log(res),
);
