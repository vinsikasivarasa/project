let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
let filter = "all";

function saveTasks() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

function addTask() {
  const input = document.getElementById("taskInput");
  const text = input.value.trim();

  if (text === "") return;

  tasks.push({
    id: Date.now(),
    text: text,
    completed: false
  });

  input.value = "";
  saveTasks();
  renderTasks();
}

function toggleTask(id) {
  tasks = tasks.map(task =>
    task.id === id ? { ...task, completed: !task.completed } : task
  );
  saveTasks();
  renderTasks();
}

function deleteTask(id) {
  const listItems = document.querySelectorAll("li");

  listItems.forEach(li => {
    if (li.innerHTML.includes(id)) {
      li.style.animation = "fadeOut 0.3s ease forwards";

      setTimeout(() => {
        tasks = tasks.filter(task => task.id !== id);
        saveTasks();
        renderTasks();
      }, 300);
    }
  });
}

function filterTasks(type) {
  filter = type;
  renderTasks();
}

function renderTasks() {
  const list = document.getElementById("taskList");
  list.innerHTML = "";

  let filtered = tasks;

  if (filter === "pending") {
    filtered = tasks.filter(t => !t.completed);
  } else if (filter === "completed") {
    filtered = tasks.filter(t => t.completed);
  }

  filtered.forEach(task => {
    const li = document.createElement("li");

    if (task.completed) li.classList.add("completed");

    li.innerHTML = `
      <span onclick="toggleTask(${task.id})">${task.text}</span>
      <button onclick="deleteTask(${task.id})">X</button>
    `;

    list.appendChild(li);
  });
}

renderTasks();
// Random background images
const images = [
  "https://images.unsplash.com/photo-1522202176988-66273c2fd55f",
  "https://images.unsplash.com/photo-1498050108023-c5249f4df085",
];

let index = 0;

function changeBg() {
  document.body.style.backgroundImage = `url(${images[index]})`;
  document.body.style.backgroundSize = "cover";
  document.body.style.backgroundPosition = "center";
  
  index = (index + 1) % images.length;
}

// change every 5 seconds
setInterval(changeBg, 5000);

// first load
changeBg();