
# TechBridge Intern Management Platform

## Project Overview
The TechBridge Intern Management Platform is a web application designed to help interns track their internship progress, manage tasks, and explore learning challenges across Web Development and Data Analytics.

This project combines the work completed in previous TechBridge internship tasks into one platform, connecting a responsive frontend to a backend API.

## Technologies Used
- HTML5
- CSS3
- JavaScript
- Node.js
- Express.js
- REST API
- JSON
- Git and GitHub

## Features
- Professional landing page with navigation.
- Intern dashboard displaying tasks and progress.
- Automatic calculation of completed and remaining tasks.
- Interactive task status management.
- Backend API integration using JavaScript Fetch API.
- Challenge Hub featuring Web Development and Data Analytics challenges.
- Search and filtering functionality.
- Responsive design for desktop, tablet, and mobile.
- Loading indicators and API error handling.

## Project Structure

```text
Techbridge-final-project/
│
├── frontend/
│   ├── index.html
│   ├── dashboard.html
│   ├── challenges.html
│   ├── styles/
│   │   └── style.css
│   └── scripts/
│       ├── main.js
│       ├── dashboard.js
│       └── challenges.js
│
├── backend/
│   ├── server.js
│   ├── package.json
│   ├── data/
│   │   └── tasks.json
│   └── routes/
│
├── assets/
│   └── images/
│
└── README.md
```

## How to Run the Project

### 1. Clone the repository
```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

### 2. Navigate to the backend folder
```bash
cd backend
```

### 3. Install dependencies
```bash
npm install
```

### 4. Start the backend server
```bash
npm start
```

The API will run at:
`http://localhost:3000`

### 5. Open the frontend
Open `frontend/index.html` in your browser.

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/tasks` | Retrieve all tasks |
| GET | `/api/tasks/:id` | Retrieve a specific task |
| PUT | `/api/tasks/:id` | Update a task's status |

## Learning Outcomes

This project strengthened my understanding of frontend and backend development, REST API integration, asynchronous JavaScript, JSON data handling, responsive design, and application deployment.

It also helped me understand how different parts of a web application communicate to deliver a complete user experience.

## Author
Marvellous Rufus

TechBridge Web Development Intern
