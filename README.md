# Online Quiz System

[Open the live quiz](https://online-quiz-system-sooty-nine.vercel.app/) · [Admin dashboard](https://online-quiz-system-sooty-nine.vercel.app/dashboard)

## Kyungdong University Global

Department of Smart Computing

Web Design Final Project

## Project Description

The Online Quiz System is a full-stack web application
that allows students to register, answer multiple-choice
questions, calculate their scores and store quiz results
in PostgreSQL on Vercel or SQLite during local development.

## Features

- Student registration
- 10 multiple-choice questions
- Next and Previous navigation
- 10-minute countdown timer
- Automatic score calculation
- Pass and Fail evaluation
- Answer review
- Persistent quiz results
- Student Results Dashboard

## Technologies Used

- HTML5
- CSS3
- JavaScript
- Python
- Flask
- SQLite and PostgreSQL
- Git and GitHub

## Installation Instructions

Install Python 3.9 or newer before running the project.
A currently supported Python version is recommended.

After installing the requirements and before starting the server, create a local
`.env` file with `QUIZ_SECRET_KEY` and `QUIZ_ADMIN_PASSWORD_HASH`. Run these
commands in the activated environment to generate the respective values.

    python -c "import secrets; print(secrets.token_hex(32))"
    python -c "import getpass; from werkzeug.security import generate_password_hash; print(generate_password_hash(getpass.getpass(), method='pbkdf2:sha256'))"

Sign in to the dashboard with the username `admin` and your chosen password.

### macOS

    python3 -m venv venv
    source venv/bin/activate
    python -m pip install -r requirements.txt
    python database.py
    python app.py

### Windows

    py -m venv venv
    venv\Scripts\activate.bat
    python -m pip install -r requirements.txt
    python database.py
    python app.py

Use Command Prompt for the Windows instructions.

After starting Flask, open [the local quiz](http://127.0.0.1:5001/) or
[the local dashboard](http://127.0.0.1:5001/dashboard). If you use VS Code
Live Server, keep Flask running and set `liveServer.settings.proxy` in your
workspace settings to forward requests to Flask. Restart Live Server after
changing the setting.

```json
{
  "liveServer.settings.proxy": {
    "enable": true,
    "baseUri": "/",
    "proxyUri": "http://127.0.0.1:5001"
  }
}
```

## Vercel deployment

In `vercel.json`, `framework` selects Flask, `rewrites` maps the public QR image path to its Flask route, and `buildCommand` runs the database setup during deployment.

Import the repository using the Flask preset. Connect a PostgreSQL database and
set `DATABASE_URL`, `QUIZ_SECRET_KEY`, `QUIZ_ADMIN_PASSWORD_HASH`, and
`QUIZ_HTTPS=1` in the production environment. Set the build command to
`python database.py` to create the results table before serving requests.
Local development uses SQLite when no database URL is configured.

## Live website links

- [Quiz homepage](https://online-quiz-system-sooty-nine.vercel.app/) — start a quiz.
- [Student results dashboard](https://online-quiz-system-sooty-nine.vercel.app/dashboard) — sign in as an administrator to view scores.
- [Database results (JSON)](https://online-quiz-system-sooty-nine.vercel.app/results) — open this link after signing in to the dashboard in the same browser.

## Database

Local SQLite file: `quiz.db`

Table Name: quiz_results

Stored Information:

- Record ID
- Student Name
- Student ID
- Score
- Total Questions
- Pass or Fail
- Submission Date and Time

## Project Architecture

Frontend: HTML, CSS and JavaScript

Backend: Python Flask

Database: SQLite locally and PostgreSQL on Vercel

## Limitations

This project is designed for local educational
demonstration. Quiz scoring runs in the browser.

Use fictional student information for testing.

## Conclusion

This project demonstrates the integration of frontend
web technologies, backend programming and relational
database management in a single web application.

## Presentation script

**Show the GitHub repository.**

“Good morning, everyone. Our project is an Online Quiz System. This is our code on GitHub. Let me show you how it works.”

**Open the live quiz and start with a demo name and ID.**

“A student enters their name and ID to begin. The quiz has ten questions and a ten-minute timer. I can choose an answer and go back to change it.”

**Click Submit Quiz and confirm.**

“I’ll submit early so you can see my result. The page shows my score and lets me review my answers. Six out of ten is a pass.”

**Show the admin dashboard.**

“An admin can sign in here to see saved results. We built the backend with Python and Flask, stored the results in PostgreSQL, and hosted the site on Vercel. Thank you.”
