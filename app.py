
from flask import Flask, send_from_directory, request, jsonify
import sqlite3
from pathlib import Path

app = Flask(__name__)

DB_PATH = Path(__file__).parent / "quiz.db"


# Display the homepage
@app.route("/")
def home():
    return send_from_directory(app.root_path, "index.html")


# Load CSS
@app.route("/style.css")
def css():
    return send_from_directory(app.root_path, "style.css")


# Load JavaScript
@app.route("/script.js")
def javascript():
    return send_from_directory(app.root_path, "script.js")


# Save quiz results
@app.route("/save_result", methods=["POST"])
def save_result():

    data = request.get_json(silent=True)

    if not isinstance(data, dict):
        return jsonify({"message": "Invalid data"}), 400

    student_name = data.get("student_name")
    student_id = data.get("student_id")
    score = data.get("score")

    total_questions = 10

    if (
        not isinstance(student_name, str)
        or not student_name.strip()
        or not isinstance(student_id, str)
        or not student_id.strip()
        or type(score) is not int
        or not 0 <= score <= total_questions
    ):
        return jsonify({"message": "Invalid quiz result"}), 400

    result = "Pass" if score >= 6 else "Fail"

    connection = sqlite3.connect(DB_PATH)
    cursor = connection.cursor()

    cursor.execute("""
        INSERT INTO quiz_results
        (student_name, student_id, score,
         total_questions, result)
        VALUES (?, ?, ?, ?, ?)
    """, (
        student_name.strip(),
        student_id.strip(),
        score,
        total_questions,
        result
    ))

    connection.commit()
    connection.close()

    return jsonify({
        "message": "Result saved successfully!",
        "result": result
    }), 201


# Display all saved results
@app.route("/results")
def results():

    connection = sqlite3.connect(DB_PATH)
    connection.row_factory = sqlite3.Row

    records = connection.execute(
        "SELECT * FROM quiz_results ORDER BY id DESC"
    ).fetchall()

    connection.close()

    return jsonify([dict(record) for record in records])


# Display Student Results Dashboard
@app.route("/dashboard")
def dashboard():
    return send_from_directory(
        app.root_path, "results.html"
    )


# Load Dashboard CSS
@app.route("/dashboard.css")
def dashboard_css():
    return send_from_directory(
        app.root_path, "dashboard.css"
    )



# Start the server
if __name__ == "__main__":
    app.run(debug=True, port=5001)
