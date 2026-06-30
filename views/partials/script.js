let todos = [];

function addTodo() {
  const text = document.getElementById("taskInput").value.trim();
  const date = document.getElementById("dateInput").value;

  if (!text) return alert("Enter task");

  todos.push({
    text,
    date,
    important: false,
  });

  document.getElementById("taskInput").value = "";
  render();
}

function render() {
  const list = document.getElementById("taskList");
  list.innerHTML = "";

  todos.forEach((todo, index) => {
    const div = document.createElement("div");
    div.className = "task " + (todo.important ? "important" : "");

    div.innerHTML = `
      <span>${todo.text} (${todo.date || "No date"})</span>
      <div class="buttons">
        <button class="star" onclick="togglePriority(${index})">
          <i class="fa-solid fa-star"></i>
        </button>
        <button class="edit" onclick="editTodo(${index})">
          <i class="fa-solid fa-pen"></i>
        </button>
        <button class="delete" onclick="deleteTodo(${index})">
          <i class="fa-solid fa-xmark"></i>
        </button>
      </div>
    `;

    list.appendChild(div);
  });
}

function deleteTodo(index) {
  todos.splice(index, 1);
  render();
}

function editTodo(index) {
  const newText = prompt("Edit task:", todos[index].text);
  if (newText !== null && newText.trim() !== "") {
    todos[index].text = newText;
    render();
  }
}

function togglePriority(index) {
  todos[index].important = !todos[index].important;
  render();
}
