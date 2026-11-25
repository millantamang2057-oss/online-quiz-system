# Online Quiz System

## Kyungdong University

Department of Smart Computing

Web Design Final Project

## Project Description

The Online Quiz System is a full-stack web application
that allows students to register, answer multiple-choice
questions, calculate their scores and store quiz results
in an SQLite database.

## Features

- Student registration
- 10 multiple-choice questions
- Next and Previous navigation
- 10-minute countdown timer
- Automatic score calculation
- Pass and Fail evaluation
- Answer review
- SQLite database storage
- Student Results Dashboard

## Technologies Used

- HTML5
- CSS3
- JavaScript
- Python
- Flask
- SQLite
- Git and GitHub

## Installation Instructions

Install Python 3.9 or newer before running the project.
A currently supported Python version is recommended.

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

## Website Addresses

Quiz Homepage:
http://127.0.0.1:5001/

Student Results Dashboard:
http://127.0.0.1:5001/dashboard

Database JSON Results:
http://127.0.0.1:5001/results

## Database

Database Name: quiz.db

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

Database: SQLite

## Limitations

This project is designed for local educational
demonstration. It does not include administrator
authentication or secure server-side exam scoring.

Use fictional student information for testing.

## Conclusion

This project demonstrates the integration of frontend
web technologies, backend programming and relational
database management in a single web application.
