
const API_URL = "http://localhost:3000/api/tasks";

let allTasks = [];

// Load tasks from the backend
async function loadTasks() {
    const taskContainer = document.getElementById("tasks");
    const loadingMessage = document.getElementById("loading-message");
    const errorMessage = document.getElementById("error-message");

    loadingMessage.hidden = false;
    errorMessage.hidden = true;

    try {
        const response = await fetch(API_URL);

        if (!response.ok) {
            throw new Error("Unable to load tasks.");
        }

        allTasks = await response.json();

        loadingMessage.hidden = true;

        displayTasks(allTasks);
        updateProgress(allTasks);

    } catch (error) {
        console.error("Dashboard error:", error);

        loadingMessage.hidden = true;
        errorMessage.hidden = false;
        errorMessage.textContent =
            "Unable to connect to the backend. Please make sure your server is running and try again.";

        taskContainer.innerHTML = `
            <button onclick="loadTasks()">Try Again</button>
        `;
    }
}

// Display tasks on the dashboard
function displayTasks(tasks) {
    const taskContainer = document.getElementById("tasks");

    if (tasks.length === 0) {
        taskContainer.innerHTML = "<p>No tasks found.</p>";
        return;
    }

    taskContainer.innerHTML = tasks.map(task => `
        <div class="task-card">
            <h4>Task ${task.id}: ${task.title}</h4>

            <p>${task.description}</p>

            <label for="status-${task.id}">Update Status:</label>

            <select
                id="status-${task.id}"
                onchange="updateTaskStatus(${task.id}, this.value)"
            >
                <option value="not started"
                    ${task.status === "not started" ? "selected" : ""}>
                    Not Started
                </option>

                <option value="in progress"
                    ${task.status === "in progress" ? "selected" : ""}>
                    In Progress
                </option>

                <option value="completed"
                    ${task.status === "completed" ? "selected" : ""}>
                    Completed
                </option>
            </select>
        </div>
    `).join("");
}

// Calculate and display progress
function updateProgress(tasks) {
    const total = tasks.length;
    const completed = tasks.filter(
        task => task.status === "completed"
    ).length;

    const inProgress = tasks.filter(
        task => task.status === "in progress"
    ).length;

    const remaining = total - completed;
    const percentage = total === 0
        ? 0
        : Math.round((completed / total) * 100);

    document.getElementById("total-tasks").textContent = total;
    document.getElementById("completed-tasks").textContent = completed;
    document.getElementById("in-progress-tasks").textContent = inProgress;
    document.getElementById("remaining-tasks").textContent = remaining;

    document.getElementById("progress-percentage").textContent =
        `${percentage}%`;

    document.getElementById("progress-bar").style.width =
        `${percentage}%`;
}

// Update a task through the backend API
async function updateTaskStatus(id, status) {
    try {
        const response = await fetch(`${API_URL}/${id}`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ status })
        });

        if (!response.ok) {
            throw new Error("Could not update task.");
        }

        const result = await response.json();

        const index = allTasks.findIndex(task => task.id === id);

        if (index !== -1) {
            allTasks[index] = result.task;
        }

        displayTasks(allTasks);
        updateProgress(allTasks);

    } catch (error) {
        alert("Task update failed. Please check your backend connection.");
        console.error(error);
        loadTasks();
    }
}

// Search tasks
document.getElementById("task-search").addEventListener("input", function () {
    const searchTerm = this.value.toLowerCase();

    const filteredTasks = allTasks.filter(task =>
        task.title.toLowerCase().includes(searchTerm) ||
        task.description.toLowerCase().includes(searchTerm)
    );

    displayTasks(filteredTasks);
});

// Start dashboard
loadTasks();
