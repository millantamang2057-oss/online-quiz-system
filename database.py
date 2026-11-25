
import sqlite3
from pathlib import Path

# Database file location
DB_PATH = Path(__file__).parent / "quiz.db"

# Connect to the database
connection = sqlite3.connect(DB_PATH)

# Create a cursor
cursor = connection.cursor()

# Create the quiz results table
cursor.execute("""
CREATE TABLE IF NOT EXISTS quiz_results (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    student_name TEXT NOT NULL,
    student_id TEXT NOT NULL,
    score INTEGER NOT NULL,
    total_questions INTEGER NOT NULL,
    result TEXT NOT NULL,
    submitted_at DATETIME DEFAULT CURRENT_TIMESTAMP
)
""")

# Save changes
connection.commit()

# Close the database connection
connection.close()

print("Database created successfully!")
