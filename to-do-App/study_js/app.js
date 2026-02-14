const input = document.getElementById("task-input");
const button = document.getElementById("submit");
const list = document.getElementById("task-list");
const clearBtn = document.getElementById("clear-btn");

let task = JSON.parse(localStorage.getItem("tasks")) || [];
const emptyText = document.createElement("p");
task.forEach(createList);

if (task.length === 0) emptyList();

function createList(t = input.value) {
  if (task.length === 1) {
    emptyText?.remove();
  }

  const listItem = document.createElement("li");
  listItem.textContent = t;
  list.appendChild(listItem);

  const deleteBtn = document.createElement("button");
  deleteBtn.textContent = "Delete";
  list.lastChild.appendChild(deleteBtn);

  deleteBtn.addEventListener("click", () => {
    const index = task.indexOf(list.lastChild.firstChild.textContent);
    if (index > -1) {
      task.splice(index, 1);
    }
    list.removeChild(list.lastChild);
    localStorage.setItem("tasks", JSON.stringify(task));
    if (task.length === 0) {
      emptyList();
    }
  });
}

function emptyList() {
  if (task.length === 0) {
    emptyText.textContent = "No tasks yet!";
    list.appendChild(emptyText);
  } else emptyText?.remove();
}

function addTask() {
  if (input.value === "") return;
  task.push(input.value);
  createList();
  input.value = "";
  localStorage.setItem("tasks", JSON.stringify(task));
  console.log(localStorage.getItem("tasks"));
}

function clearTasks() {
  task = [];
  list.innerHTML = "";
  localStorage.removeItem("tasks");
  emptyList();
}

button.addEventListener("click", addTask);
clearBtn.addEventListener("click", clearTasks);
