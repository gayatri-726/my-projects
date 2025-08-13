const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");

// Load tasks when page opens
window.onload = loadTasks;

// Add task when button clicked 
addBtn.addEventListener("click", addTask);
document.addEventListener("keypress", function (e) {
    if (e.key === "Enter") addTask();
});

function addTask() {
    const taskText = taskInput.value.trim();
    if (taskText === "") {
        alert("Please enter a task!");
        return;
    }
    createTaskElement(taskText, false);
    saveTasks();
    taskInput.value = "";
}

function createTaskElement(text, completed = false) {
    const li = document.createElement("li");
    if (completed) li.classList.add("completed");

    const completeBtn = document.createElement("button");
    completeBtn.textContent = "✓";
    completeBtn.classList.add("complete");

    const span = document.createElement("span");
    span.classList.add("task-text");
    span.textContent = text;

    const actionsDiv = document.createElement("div");
    actionsDiv.classList.add("actions");

    const editBtn = document.createElement("button");
    editBtn.textContent = "✎";
    editBtn.classList.add("edit");

    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "×";
    deleteBtn.classList.add("delete");

    actionsDiv.appendChild(editBtn);
    actionsDiv.appendChild(deleteBtn);

    li.appendChild(completeBtn);
    li.appendChild(span);
    li.appendChild(actionsDiv);

    completeBtn.addEventListener("click", () => {
        li.classList.toggle("completed");
        saveTasks();
    });

    editBtn.addEventListener("click", () => {
        const newText = prompt("Edit your task:", span.textContent);
        if (newText !== null && newText.trim() !== "") {
            span.textContent = newText.trim();
            saveTasks();
        }
    });

    deleteBtn.addEventListener("click", () => {
        li.remove();
        saveTasks();
    });

    taskList.appendChild(li);
}

function saveTasks() {
    const tasks = [];
    document.querySelectorAll("#taskList li").forEach(li => {
        tasks.push({
            text: li.querySelector(".task-text").textContent,
            completed: li.classList.contains("completed")
        });
    });
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function loadTasks() {
    const tasks = JSON.parse(localStorage.getItem("tasks")) || [];
    taskList.innerHTML = ""; // Clear existing
    tasks.forEach(task => createTaskElement(task.text, task.completed));
}