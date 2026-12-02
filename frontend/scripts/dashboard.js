// TECHBRIDGE DASHBOARD SCRIPT

const API_URL = "http://localhost:3000/api/tasks";

async function loadTasks() {
    const taskContainer = document.getElementById("tasks");

    if (!taskContainer) return;

    try {
        taskContainer.innerHTML = "<p>Loading tasks...</p>";

        const response = await fetch(API_URL);

        if (!response.ok) {
            throw new Error("Unable to load tasks");
        }

        const tasks = await response.json();

        console.log("Tasks loaded successfully:", tasks);

    } catch (error) {
        console.error("Dashboard error:", error);

        taskContainer.innerHTML = `
            <p>Unable to load tasks. Please try again.</p>
        `;
    }
}

loadTasks();
