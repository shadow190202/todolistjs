// DOM
const taskInput = document.getElementById("inputTask");
const addTaskButton = document.getElementById("addTask");
const taskList = document.getElementById("tasksList");

const tasks = [];

// Add task

function addTask() {
  const text = taskInput.value.trim();
  if (text) {
    tasks.push({
      text: text,
      completed: false,
    });
    taskInput.value = "";
    DispalyTask();
  }
}

// Display task

function DispalyTask() {
  taskList.innerHTML = "";
  tasks.forEach((task, index) => {
    const li = document.createElement("li");
    li.className = "task-item" + (task.completed ? " completed" : "");

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.className = "checkbox";
    checkbox.checked = task.completed;
    checkbox.addEventListener("change", () => toggleTask(index));

    const taskText = document.createElement("span");
    taskText.className = "task-text";
    taskText.textContent = task.text;

    const deleteButton = document.createElement("button");
    deleteButton.className = "delete-btn";
    deleteButton.textContent = "Delete";
    deleteButton.addEventListener("click", () => deleteTask(index));

    const EditButton = document.createElement("button");
    EditButton.className = "edit-btn";
    EditButton.textContent = "Edit";
    EditButton.addEventListener("click", () => editTask(index));

    li.appendChild(checkbox);
    li.appendChild(taskText);
    li.appendChild(EditButton);
    li.appendChild(deleteButton);
    taskList.appendChild(li);
  });
}

// Edit task

function editTask(index) {
    const currentTask = tasks[index].text;

    const updatedTask = prompt("Edit your task:", currentTask);

    if (updatedTask !== null && updatedTask.trim() !== "") {
        tasks[index].text = updatedTask.trim();

        DispalyTask();
    }
};

// Delete task

function deleteTask(index) {
  tasks.splice(index, 1);
  DispalyTask();
}

// Toggle tasks complete ? incomplete

function toggleTask(index) {
  tasks[index].completed = !tasks[index].completed;
  DispalyTask();
}

// Event listeners
addTaskButton.addEventListener("click", addTask);
taskInput.addEventListener("keypress", (e) => {
  if (e.key === "Enter") {
    addTask();
  }
});

DispalyTask();
