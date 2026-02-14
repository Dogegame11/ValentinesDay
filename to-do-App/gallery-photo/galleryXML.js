const request = "https://jsonplaceholder.typicode.com/users/";

function sendRequest(method, url, body = null) {
  return new Promise((resolve, reject) => {
    const xhr = new XMLHttpRequest();

    xhr.open(method, url);

    xhr.responseType = "json";
    xhr.setRequestHeader("Content-Type", "application/json");

    xhr.onload = () => {
      resolve(xhr.response);
    };

    xhr.onerror = () => {
      reject(xhr.response);
    };

    xhr.send(JSON.stringify(body));
  });
}
body = {
  name: "Max",
  age: 25,
};

sendRequest("POST", request, body).then((data) => console.log(data));
sendRequest("GET", request).then((data) => console.log(data));
