# ✈️ Flight Data Analyst Agent

### An AI-Powered Data Analytics, SQL & Agent Evaluation Project

An AI-powered Flight Data Analyst Agent designed to analyze US domestic flight data, answer business questions using SQL, interpret metric definitions, and generate reliable analytical reports.

This project explores how AI agents can perform real-world data analysis while maintaining accuracy, consistency, and transparency through structured evaluation and regression testing.

🔗 **Live Demo:** https://fastidious-douhua-882848.netlify.app/

---

## 🚀 Project Overview

The Flight Data Analyst Agent analyzes airline and airport performance using real-world US domestic flight data from the Thanksgiving 2025 travel period.

The project combines an AI coding agent, SQL-based analytical tools, a structured analysis playbook, and an interactive evaluation dashboard.

The primary objective is to ensure that an AI agent does not simply generate answers, but produces results that follow consistent business definitions and can be independently evaluated.

## 🎯 Key Achievements

- Improved the completed agent evaluation score from **3/6 to 6/6**.
- Achieved zero regressions in the final completed evaluation runs.
- Identified and corrected inconsistencies in business metric definitions.
- Developed SQL-driven analysis of airline cancellations and flight performance.
- Created an interactive dashboard to explore evaluation history, SQL queries, and analytical results.
- Generated a stakeholder report identifying airline and airport performance risks.

## 📊 Project Highlights

### 1. AI Agent Evaluation Dashboard

An interactive dashboard that tracks agent evaluation scores, identifies regressions, and displays the SQL queries behind analytical answers.

### 2. Flight Data Tour

An interactive data exploration experience featuring:

- Five days of US domestic flight activity.
- Airport locations and flight routes.
- Airline and airport performance statistics.
- Cancellation patterns and geographical insights.

### 3. Metric Definitions

A dedicated interface explaining how business metrics are calculated, including:

- Completed Flights
- On-Time Rate
- Cancellation Rate
- Average Arrival Delay
- Busiest Airport
- Flight Routes

Users can explore alternative metric interpretations and understand how different definitions affect analytical results.

### 4. Stakeholder Analytics Report

Generated a winter-break flight performance report with supporting SQL queries, airline comparisons, and an on-time performance chart.

The report highlights potential travel risks involving airline performance and connections through major airports.

## 🛠️ Technology Stack

| Category | Technologies |
|---|---|
| AI & Evaluation | AI Agent Evaluation, Claude Code |
| Database | SQLite |
| Query Language | SQL |
| Programming | JavaScript, Node.js |
| Frontend | HTML5, CSS3 |
| Data Visualization | Interactive Charts, JavaScript |
| Deployment | Netlify |
| Development Tools | Visual Studio Code, Git, GitHub |

## 📁 Project Structure

```text
data-analyst-agent-starter/
│
├── console/
│   ├── index.html
│   ├── data.html
│   ├── definitions.html
│   ├── common.js
│   ├── guide-data.js
│   ├── reports-data.js
│   ├── score-data.js
│   ├── trace-data.js
│   ├── us-map.js
│   └── style.css
│
├── data/
│   └── flights.db
│
├── evals/
│   ├── questions.json
│   ├── record-answer.js
│   └── score.js
│
├── runs/
│   ├── answers-baseline.json
│   ├── answers-definitions-fixed.json
│   ├── q1.sql
│   ├── q2.sql
│   ├── q3.sql
│   ├── q4.sql
│   ├── q5.sql
│   ├── q6.sql
│   ├── winter-break-on-time-chart.json
│   └── winter-break-report.md
│
├── skills/
│   └── flight-analysis/
│       └── SKILL.md
│
├── tools/
│   ├── describe-data.js
│   ├── run-sql.js
│   ├── save-report.js
│   ├── TOOLS.md
│   └── lib/
│
├── .gitignore
├── AGENTS.md
└── README.md
```

Note: The database file and private evaluation answer key are not distributed with the public repository. The database must be supplied locally for the analytical tools to run.

## ⚙️ Getting Started

### Prerequisites

- Node.js 22.13 or newer.
- Visual Studio Code or another code editor.
- An AI coding agent such as Claude Code, Codex, or Cursor.
- SQLite database file: `data/flights.db`.

### 1. Clone the Repository

```bash
git clone https://github.com/poojasukhdeve-project/data-analyst-agent-starter.git
```

### 2. Navigate to the Project

```bash
cd data-analyst-agent-starter
```

### 3. Configure the Dataset

Place the flight database at:

```text
data/flights.db
```

### 4. Inspect the Dataset

Run the following command:

```bash
node tools/describe-data.js
```

### 5. Explore the Dashboard

Open the following file in your browser:

```text
console/index.html
```

You can explore the evaluation results, flight data, and metric definitions.

## 📈 Evaluation Results

| Evaluation Stage | Score | Regressions |
|---|---:|---:|
| Before playbook update | 6/6 | — |
| Baseline | 3/6 | 3 |
| Definitions fixed | 6/6 | 0 |
| Final definitions fixed | 6/6 | 0 |

**Key result:** The completed evaluation improved from 3/6 to 6/6 after refining metric definitions and the analytical playbook, with no regressions in the final completed runs.

## 📚 Dataset & Sources

The project uses US domestic airline performance data covering November 26–30, 2025.

**Dataset overview:**
- 91,956 unique scheduled flights.
- 92,556 total rows before duplicate removal.
- 600 intentionally introduced duplicate rows.
- 14 airlines.
- 340 airports.

**Data sources:**

1. US Department of Transportation – Bureau of Transportation Statistics:  
   https://www.transtats.bts.gov/

2. OurAirports – Airport names and locations:  
   https://ourairports.com/data/

3. US Atlas – Geographic map data:  
   https://github.com/topojson/us-atlas

The original government flight data is publicly available. The project also introduces 600 duplicate rows for evaluation and data-quality testing.

## 💡 Key Learnings

Working on this project strengthened my understanding of:

- Building and evaluating AI-powered analytical agents.
- Writing SQL queries for business intelligence.
- Translating business requirements into precise metric definitions.
- Identifying data-quality issues and analytical inconsistencies.
- Designing evaluation workflows to detect regressions.
- Building interactive dashboards and stakeholder-ready reports.

**My biggest takeaway:** Building a reliable AI agent is not just about generating answers. It is about making those answers accurate, explainable, reproducible, and consistent with business definitions.

---

## 👩‍💻 Author

**Pooja Sukhdeve**

MS Computer Science | Data Analytics | AI & Machine Learning | Software Engineering

- **GitHub:** https://github.com/poojasukhdeve-project
- **Portfolio:** https://pooja-sukhdeve-professional-site.vercel.app/

---

⭐ If you find this project interesting, feel free to explore the live demo and connect with me!
