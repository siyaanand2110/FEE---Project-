# Smart To-Do and Daily Planner

## About the Project
Smart To-Do and Daily Planner is a React-based web application designed to help users organize their daily tasks, manage deadlines, and improve productivity. Users can create tasks, set priorities, track completion, and manage their schedules in one place.

## Features
- Add and manage daily tasks
- Set task priorities (High, Medium, Low)
- Set due dates for tasks
- Mark tasks as completed
- View and organize tasks
- Calendar view for task scheduling
- Study planner with a rule-based study timetable, progress tracking, and optional task integration
- Open Library book search for study resources
- Responsive and user-friendly interface

## Study Planner
Open **Study Planner** in the top navigation to create a schedule from a subject, exam date, available daily study time, session length, and topic list. Study sessions are saved in LocalStorage under `smart-planner-study-plans`. You can complete, edit, or remove sessions, and add selected sessions to the dashboard as Exam tasks.

The timetable uses a transparent rule-based schedule generator; it does not call an AI model. Book suggestions are fetched from Open Library when a subject is selected.

## Technologies Used
- React.js
- JavaScript
- HTML5
- CSS3
- Vite
- Tailwind CSS

## Installation and Setup

1. Clone the repository:
   ```bash
   git clone https://github.com/Smart-To-Do-And-Daily-Planner/FEE---Project-.git
   ```

2. Open the project folder:
   ```bash
   cd FEE---Project-
   ```

3. Install dependencies:
   ```bash
   npm install
   ```

4. Start the development server:
   ```bash
   npm run dev
   ```

5. Open the local URL displayed in your terminal in a web browser.

## Project Structure

```text
daily-planner/
├── public/
├── src/
├── index.html
├── package.json
├── package-lock.json
├── vite.config.js
└── README.md
```

## Team Collaboration
This project is developed collaboratively using Git and GitHub. Team members can work on separate branches, commit their changes, and submit pull requests for review.

## Project Goal
To provide a simple and effective tool for planning daily activities, tracking tasks, and managing time efficiently.

---
**Project:** Smart To-Do and Daily Planner  
**Built with:** React.js and Vite
