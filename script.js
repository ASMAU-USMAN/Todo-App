// ===== R5: Store tasks in an array of objects =====
// Each task looks like: { text: "...", done: false }
let tasks = [];

// ===== Grab references to elements already in index.html =====
const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const errorMsg = document.getElementById("errorMsg");
const taskList = document.getElementById("taskList");
const clearBtn = document.getElementById("clearBtn");
const remainingCount = document.getElementById("remainingCount");
const allDoneMsg = document.getElementById("allDoneMsg");
const colorCircles = document.querySelectorAll(".color-circle");

// ===== Helper: show a temporary error/info message =====
function showMessage(text) {
  errorMsg.textContent = text;
  clearTimeout(showMessage.timer);
  showMessage.timer = setTimeout(() => {
    errorMsg.textContent = "";
  }, 2000);
}

// ===== R4: Update the "tasks remaining" counter =====
function updateCounter() {
  // filter() to count undone tasks
  const undoneCount = tasks.filter((task) => !task.done).length;
  remainingCount.textContent = undoneCount;

  // Show the "all done" celebration message when there are tasks
  // and none of them are left undone
  if (tasks.length > 0 && undoneCount === 0) {
    allDoneMsg.classList.add("visible");
  } else {
    allDoneMsg.classList.remove("visible");
  }
}

// ===== R2 / R3: Render the array to the page =====
// Rebuilds the <li> list from scratch every time the array changes,
// so the page always reflects what is stored in `tasks` (R5).
function renderTasks() {
  taskList.innerHTML = "";

  tasks.forEach((task, index) => {
    const li = document.createElement("li");
    li.className = "task-item" + (task.done ? " done" : "");

    const span = document.createElement("span");
    span.className = "task-text";
    span.textContent = task.text;

    const doneBtn = document.createElement("button");
    doneBtn.className = "done-btn";
    doneBtn.textContent = task.done ? "Undo" : "Done";
    doneBtn.addEventListener("click", () => toggleDone(index));

    const deleteBtn = document.createElement("button");
    deleteBtn.className = "delete-btn";
    deleteBtn.textContent = "Delete";
    deleteBtn.addEventListener("click", () => deleteTask(index));

    li.appendChild(span);
    li.appendChild(doneBtn);
    li.appendChild(deleteBtn);
    taskList.appendChild(li);
  });

  updateCounter();
}

// ===== R1 / B2: Add a task =====
function addTask() {
  const text = taskInput.value.trim();

  // Conditionals + truthy/falsy check for empty input
  if (!text) {
    showMessage("Please type a task first");
    return;
  }

  // ===== B2: Prevent duplicates =====
  const alreadyExists = tasks.some((task) => task.text.toLowerCase() === text.toLowerCase());
  if (alreadyExists) {
    showMessage("This task already exists!");
    return;
  }

  // push() into the array (R5)
  tasks.push({ text: text, done: false });

  // Clear the input automatically
  taskInput.value = "";

  renderTasks();
}

// ===== R2: Mark a task as done / undone (toggle) =====
function toggleDone(index) {
  tasks[index].done = !tasks[index].done;
  renderTasks();
}

// ===== R3: Delete a task permanently =====
function deleteTask(index) {
  tasks.splice(index, 1);
  renderTasks();
}

// ===== Clear all tasks =====
function clearAll() {
  tasks = [];
  renderTasks();
}

// ===== Event listeners =====
addBtn.addEventListener("click", addTask);

// Let the user press Enter to add a task too
taskInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    addTask();
  }
});

clearBtn.addEventListener("click", clearAll);

// ===== BONUS: Color picker =====
colorCircles.forEach((circle) => {
  circle.addEventListener("click", () => {
    document.body.style.backgroundColor = circle.dataset.color;

    // Move the "active" highlight to the clicked circle
    colorCircles.forEach((c) => c.classList.remove("active"));
    circle.classList.add("active");
  });
});

// ===== Initial render on page load =====
renderTasks();
