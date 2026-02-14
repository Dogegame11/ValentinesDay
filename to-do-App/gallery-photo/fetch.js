const request = "https://jsonplaceholder.typicode.com/users/";

const delay = (ms) => {
  return new Promise((r) => {
    setTimeout(() => r(), ms);
  });
};
// delay(2000).then(() => console.log("2 seconds"));

// function fetchExample() {
//   console.log("fetch started...");
//   return delay(3000)
//     .then(() => {
//       return fetch(request);
//     })
//     .then((response) => response.json);
// }

// fetchExample().then((data) => console.log(data));

// async function fetchAsync() {
//   console.log("fetch started...");
//   try {
//     await delay(2000);
//     const response = await fetch(request);
//     const data = await response.json();
//     console.log("data: ", data);
//   } catch (e) {
//     console.error(e);
//   } finally {
//     console.log("finnaly result");
//   }
// }

// fetchAsync();

// async function getData() {
//   const response = await fetch(request);
//   const data = await response.json();
//   console.log(data);
// }

// getData();

// fetch(request)
//   .then((response) => response.json())
//   .then((data) => console.log(data));

// fetch(request)
//   .then((response) => {
//     if (
//       response.ok &&
//       response.headers.get("Content-Type")?.includes("application/json")
//     ) {
//       return response.json();
//     } else {
//       throw new Error("Invalid response");
//     }
//   })
//   .then((dataUser) => console.log("data:", dataUser));

// fetch(request).then((response) => {
//   const headersData = {}; // зберігатимемо всі заголовки як об’єкт

//   for (let [name, value] of response.headers) {
//     console.log(`${name}: ${value}`);
//     headersData[name] = value;
//   }

//   const result = document.createElement("p");
//   result.textContent = JSON.stringify(headersData, null, 2);

//   document.body.appendChild(result); // додати в HTML
// });

async function dataDisplay() {
  const response = await fetch(request);
  const getData = await response.json();

  console.log(getData);

  const result = document.createElement("p");
  result.textContent = JSON.stringify(getData);
  document.body.append(result);
}

dataDisplay();
