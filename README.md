# 🔍 Codeforces Analytics

A modern dashboard for analyzing Codeforces user profiles — built with React, Tailwind CSS, and Chart.js, with a custom violet/teal dark theme.

## Overview

CF Insights turns a Codeforces handle's submission history into actionable insights: rating stats, topic strengths/weaknesses, difficulty distribution, unsolved backlog, upcoming contests, and recent activity.

## Features

- Search any Codeforces handle
- Current/Max rating and rank
- Difficulty distribution (bar chart)
- Topic distribution (pie chart)
- Weak topic detection (based on attempts/accuracy)
- Unsolved problem backlog
- Upcoming contests feed
- Recent submissions log

## Tech Stack

| Technology     | Purpose            |
| -------------- | ------------------ |
| React          | Frontend framework |
| Tailwind CSS   | Styling            |
| Chart.js       | Data visualization |
| Codeforces API | User & contest data|
| Vite           | Build tool          |

## Project Structure

```
src/
├── assets/
├── components/
│   ├── Header.jsx
│   ├── SearchBar.jsx
│   ├── Loader.jsx
│   ├── UnsolvedProblems.jsx
│   ├── UpcomingContests.jsx
│   ├── Stats/
│   │   └── StatsOverview.jsx
│   ├── Charts/
│   │   ├── DifficultyChart.jsx
│   │   └── TopicChart.jsx
│   └── Tables/
│       ├── WeakTopicsTable.jsx
│       └── RecentSubmissionsTable.jsx
├── hooks/
│   └── useCodeforces.js
├── services/
│   └── codeforcesApi.js
├── utils/
│   ├── analytics.js
│   └── rankColors.js
├── App.jsx
├── main.jsx
└── index.css
```

## Installation

```bash
git clone <your-repo-url>
cd cf-insights
npm install
npm run dev
```

## Codeforces APIs Used

- `https://codeforces.com/api/user.info`
- `https://codeforces.com/api/user.status`
- `https://codeforces.com/api/contest.list`

## License

MIT
