// FocusFlow Dashboard
//part 1


// DOM Elements

const taskForm = document.getElementById("taskForm");
const taskContainer = document.getElementById("taskContainer");

const totalTask = document.getElementById("totalTask");
const completedTask = document.getElementById("completedTask");
const pendingTask = document.getElementById("pendingTask");
const highTask = document.getElementById("highTask");

const progressBar = document.getElementById("progressBar");
const progressPercent = document.getElementById("progressPercent");

const toast = document.getElementById("toast");

let tasks = [];

function saveTasks() {
    // No localStorage
}


// Toast Notification


function showToast(message) {

    toast.textContent = message;

    toast.classList.add("show");

    setTimeout(() => {

        toast.classList.remove("show");

    }, 2500);

}


// Add Task


taskForm.addEventListener("submit", function (e) {

    e.preventDefault();

    const task = {

        id: Date.now(),

        title: document.getElementById("title").value,

        description: document.getElementById("description").value,

        priority: document.getElementById("priority").value,

        category: document.getElementById("category").value,

        dueDate: document.getElementById("dueDate").value,

        completed: false

    };

    tasks.push(task);

    saveTasks();

    renderTasks();

    taskForm.reset();

    showToast("Task Added Successfully");

});


// Render Tasks


function renderTasks() {

    taskContainer.innerHTML = "";

    tasks.forEach(task => {

        const card = document.createElement("div");

        card.className = "task";

        if (task.completed) {

            card.classList.add("completed");

        }

        card.innerHTML = `

        <h3>${task.title}</h3>

        <p>${task.description}</p>

        <div class="task-info">

            <span class="badge ${task.priority.toLowerCase()}">
                ${task.priority}
            </span>

            <span class="badge">
                ${task.category}
            </span>

            <span class="badge date">
                ${task.dueDate}
            </span>

        </div>

        <div class="task-buttons">

            <button class="complete-btn"
            onclick="toggleComplete(${task.id})">

                <i class="fa-solid fa-check"></i>

            </button>

            <button class="edit-btn"
            onclick="editTask(${task.id})">

                <i class="fa-solid fa-pen"></i>

            </button>

            <button class="delete-btn"
            onclick="deleteTask(${task.id})">

                <i class="fa-solid fa-trash"></i>

            </button>

        </div>

        `;

        taskContainer.appendChild(card);

    });

    updateStats();

}


// Delete Task


function deleteTask(id) {

    tasks = tasks.filter(task => task.id !== id);

    saveTasks();

    renderTasks();

    showToast("Task Deleted");

}


// Complete Task


function toggleComplete(id) {

    tasks = tasks.map(task => {

        if (task.id === id) {

            task.completed = !task.completed;

        }

        return task;

    });

    saveTasks();

    renderTasks();

}


// Statistics


function updateStats() {

    totalTask.textContent = tasks.length;

    const completed = tasks.filter(task => task.completed).length;

    const pending = tasks.length - completed;

    const high = tasks.filter(task => task.priority === "High").length;

    completedTask.textContent = completed;

    pendingTask.textContent = pending;

    highTask.textContent = high;

    let progress = 0;

    if (tasks.length > 0) {

        progress = Math.round((completed / tasks.length) * 100);

    }

    progressBar.style.width = progress + "%";

    progressPercent.textContent = progress + "%";

}


// Initial Load


renderTasks();


// FocusFlow Dashboard
// Part 2


// Search & Filter Elements
const searchTask = document.getElementById("searchTask");
const filterPriority = document.getElementById("filterPriority");

// Theme Button
const themeBtn = document.getElementById("themeBtn");

// Quote Element
const quote = document.getElementById("quote");


// Edit Task


function editTask(id) {

    const task = tasks.find(task => task.id === id);

    if (!task) return;

    document.getElementById("title").value = task.title;
    document.getElementById("description").value = task.description;
    document.getElementById("priority").value = task.priority;
    document.getElementById("category").value = task.category;
    document.getElementById("dueDate").value = task.dueDate;

    // Remove old task
    tasks = tasks.filter(task => task.id !== id);

    saveTasks();
    renderTasks();

    showToast("Edit the task and click Add Task");
}


// Search Tasks


searchTask.addEventListener("keyup", () => {

    const value = searchTask.value.toLowerCase();

    const cards = document.querySelectorAll(".task");

    cards.forEach(card => {

        const text = card.innerText.toLowerCase();

        if (text.includes(value)) {

            card.style.display = "block";

        } else {

            card.style.display = "none";

        }

    });

});


// Priority Filter


filterPriority.addEventListener("change", () => {

    const selected = filterPriority.value;

    const cards = document.querySelectorAll(".task");

    cards.forEach(card => {

        if (selected === "All") {

            card.style.display = "block";

        }

        else if (
            card.innerHTML.includes(selected)
        ) {

            card.style.display = "block";

        }

        else {

            card.style.display = "none";

        }

    });

});


// Dark / Light Theme


themeBtn.addEventListener("click", () => {

    document.body.classList.toggle("light");

    if (document.body.classList.contains("light")) {

        themeBtn.innerHTML =
            '<i class="fa-solid fa-sun"></i>';

    } else {

        themeBtn.innerHTML =
            '<i class="fa-solid fa-moon"></i>';

    }

});

themeBtn.addEventListener("click", () => {

    document.body.classList.toggle("light");

    if (document.body.classList.contains("light")) {

        localStorage.setItem(
            "focusflowTheme",
            "light"
        );

        themeBtn.innerHTML =
            '<i class="fa-solid fa-sun"></i>';

    } else {

        localStorage.setItem(
            "focusflowTheme",
            "dark"
        );

        themeBtn.innerHTML =
            '<i class="fa-solid fa-moon"></i>';

    }

});


// Motivational Quotes


const quotes = [

    "Small progress is still progress.",

    "Success begins with a single step.",

    "Discipline beats motivation.",

    "Dream big. Start small.",

    "Focus on progress, not perfection.",

    "Every task completed is a victory.",

    "Great things take consistency.",

    "Push yourself because no one else will."

];

function loadQuote() {

    const random = Math.floor(

        Math.random() * quotes.length

    );

    quote.textContent = quotes[random];

}

loadQuote();

// Change quote every 15 seconds

setInterval(loadQuote, 15000);


// Keyboard Shortcut
// Ctrl + /
// Focus Search Box


document.addEventListener("keydown", (e) => {

    if (e.ctrlKey && e.key === "/") {

        e.preventDefault();

        searchTask.focus();

        showToast("Search Activated");

    }

});


// Welcome Message


window.addEventListener("load", () => {

    showToast("Welcome to FocusFlow 🚀");

});


// Prevent Empty Description


document.getElementById("description")
    .addEventListener("blur", () => {

        if (
            document.getElementById("description")
                .value.trim() === ""
        ) {

            document.getElementById("description")
                .value = "No description added.";

        }

    });