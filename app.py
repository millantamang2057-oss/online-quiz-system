from admin_auth import init_admin, admin_required
from flask import Flask, send_from_directory, request, jsonify
from database import engine, quiz_results

app = Flask(__name__)
init_admin(app)

# Display the homepage
@app.route("/index.html")
@app.route("/")
def home():
    return send_from_directory(app.root_path, "index.html")


@app.route("/public/quiz-qr.png")
@app.route("/quiz-qr.png")
def quiz_qr():
    return send_from_directory(app.root_path, "public/quiz-qr.png")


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

    # The browser sends the student details and its calculated score as JSON.
    data = request.get_json(silent=True)

    if not isinstance(data, dict):
        return jsonify({"message": "Invalid data"}), 400

    student_name = data.get("student_name")
    student_id = data.get("student_id")
    score = data.get("score")

    total_questions = 10

    # Require student details and a whole-number score within the ten-question range.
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

    # Save one attempt in a transaction. A successful insert is committed on exit.
    with engine.begin() as connection:
        connection.execute(quiz_results.insert().values(
            student_name=student_name.strip(),
            student_id=student_id.strip(),
            score=score,
            total_questions=total_questions,
            result=result,
        ))

    return jsonify({
        "message": "Result saved successfully!",
        "result": result
    }), 201


# Display all saved results
@app.route("/results")
@admin_required
def results():

    with engine.connect() as connection:
        # The dashboard requests these rows as JSON and displays the newest attempt first.
        records = connection.execute(
            quiz_results.select().order_by(quiz_results.c.id.desc())
        ).mappings()
        results_list = []
        for record in records:
            row = dict(record)
            if row["submitted_at"] is not None:
                row["submitted_at"] = row["submitted_at"].isoformat(sep=" ")
            results_list.append(row)
    return jsonify(results_list)


# Display Student Results Dashboard
@app.route("/dashboard")
@admin_required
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

