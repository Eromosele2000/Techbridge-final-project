// TECHBRIDGE CHALLENGE HUB

const challenges = [
    {
        id: 1,
        title: "Sales Data Analysis",
        track: "Data Analytics",
        difficulty: "Beginner",
        description: "Analyze a sales dataset to identify revenue trends and top-performing products.",
        outcome: "Create a summary report showing sales performance and key business insights.",
        skills: "Data analysis, Excel, data interpretation",
        tools: "Microsoft Excel"
    },
    {
        id: 2,
        title: "Customer Behaviour Analysis",
        track: "Data Analytics",
        difficulty: "Intermediate",
        description: "Explore customer data to understand purchasing patterns and customer preferences.",
        outcome: "Present findings and recommendations based on customer behaviour.",
        skills: "Data cleaning, analysis, visualization",
        tools: "Excel, Power BI"
    },
    {
        id: 3,
        title: "Business Performance Dashboard",
        track: "Data Analytics",
        difficulty: "Advanced",
        description: "Build a dashboard that tracks important business performance indicators.",
        outcome: "Deliver an interactive dashboard with meaningful business insights.",
        skills: "Data visualization, reporting, KPI analysis",
        tools: "Power BI"
    },
    {
        id: 4,
        title: "Personal Portfolio Website",
        track: "Web Development",
        difficulty: "Beginner",
        description: "Create a responsive personal portfolio website using HTML and CSS.",
        outcome: "Publish a portfolio showcasing your projects and technical skills.",
        skills: "HTML, CSS, responsive design",
        tools: "HTML5, CSS3"
    },
    {
        id: 5,
        title: "Interactive Task Manager",
        track: "Web Development",
        difficulty: "Intermediate",
        description: "Build a task management application that allows users to add, update, and manage tasks.",
        outcome: "Create an interactive application with dynamic task management.",
        skills: "JavaScript, DOM manipulation, event handling",
        tools: "HTML, CSS, JavaScript"
    },
    {
        id: 6,
        title: "REST API Development",
        track: "Web Development",
        difficulty: "Advanced",
        description: "Develop a REST API that allows users to retrieve and update application data.",
        outcome: "Build a functional backend API and connect it to a frontend application.",
        skills: "Backend development, API integration",
        tools: "Node.js, Express.js"
    }
];

// Display challenge cards
function displayChallenges(challengeList) {
    const container = document.getElementById("challenge-list");

    if (challengeList.length === 0) {
        container.innerHTML = "<p>No challenges match your search.</p>";
        return;
    }

    container.innerHTML = challengeList.map(challenge => `
        <article class="challenge-card">
            <span class="challenge-tag">${challenge.track}</span>
            <span class="challenge-tag">${challenge.difficulty}</span>

            <h3>${challenge.title}</h3>

            <p>${challenge.description}</p>

            <button onclick="viewChallenge(${challenge.id})">
                View Challenge
            </button>
        </article>
    `).join("");
}

// View individual challenge details
function viewChallenge(id) {
    const challenge = challenges.find(item => item.id === id);
    const details = document.getElementById("challenge-details");

    if (!challenge) return;

    details.hidden = false;

    details.innerHTML = `
        <h3>${challenge.title}</h3>
        <p><strong>Track:</strong> ${challenge.track}</p>
        <p><strong>Difficulty:</strong> ${challenge.difficulty}</p>
        <p><strong>Description:</strong> ${challenge.description}</p>
        <p><strong>Expected Outcome:</strong> ${challenge.outcome}</p>
        <p><strong>Skills:</strong> ${challenge.skills}</p>
        <p><strong>Tools:</strong> ${challenge.tools}</p>

        <button onclick="closeChallengeDetails()">
            Close Details
        </button>
    `;

    details.scrollIntoView({ behavior: "smooth" });
}

// Close challenge details
function closeChallengeDetails() {
    const details = document.getElementById("challenge-details");
    details.hidden = true;
    details.innerHTML = "";
}

// Filter and search challenges
function filterChallenges() {
    const searchTerm = document
        .getElementById("challenge-search")
        .value.toLowerCase();

    const selectedTrack = document.getElementById("track-filter").value;
    const selectedDifficulty = document.getElementById("difficulty-filter").value;

    const filteredChallenges = challenges.filter(challenge => {
        const matchesSearch =
            challenge.title.toLowerCase().includes(searchTerm) ||
            challenge.description.toLowerCase().includes(searchTerm) ||
            challenge.skills.toLowerCase().includes(searchTerm);

        const matchesTrack =
            selectedTrack === "all" || challenge.track === selectedTrack;

        const matchesDifficulty =
            selectedDifficulty === "all" ||
            challenge.difficulty === selectedDifficulty;

        return matchesSearch && matchesTrack && matchesDifficulty;
    });

    displayChallenges(filteredChallenges);
}

// Listen for search and filter changes
document.getElementById("challenge-search")
    .addEventListener("input", filterChallenges);

document.getElementById("track-filter")
    .addEventListener("change", filterChallenges);

document.getElementById("difficulty-filter")
    .addEventListener("change", filterChallenges);

// Display all challenges when the page loads
displayChallenges(challenges);
