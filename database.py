import os
from pathlib import Path

from dotenv import load_dotenv
from sqlalchemy import (
    Column, DateTime, Integer, MetaData, Table, Text, create_engine, func
)
from sqlalchemy.engine import make_url

# Read the connection address from the environment so credentials stay outside the source code.
load_dotenv()
database_url = os.getenv("DATABASE_URL") or os.getenv("POSTGRES_URL")
if database_url:
    url = make_url(database_url)
    if url.drivername in {"postgres", "postgresql"}:
        url = url.set(drivername="postgresql+psycopg")
elif os.getenv("VERCEL"):
    raise RuntimeError("Connect a PostgreSQL database and set DATABASE_URL.")
else:
    # Local development uses a database file beside this module.
    url = f"sqlite:///{Path(__file__).with_name('quiz.db')}"

engine = create_engine(url, pool_pre_ping=True)
metadata = MetaData()
# Each row represents one submitted attempt. The database assigns its ID and timestamp.
quiz_results = Table(
    "quiz_results", metadata,
    Column("id", Integer, primary_key=True),
    Column("student_name", Text, nullable=False),
    Column("student_id", Text, nullable=False),
    Column("score", Integer, nullable=False),
    Column("total_questions", Integer, nullable=False),
    Column("result", Text, nullable=False),
    Column("submitted_at", DateTime, server_default=func.current_timestamp()),
)

if __name__ == "__main__":
    # Running this file during setup creates any missing tables and keeps existing results.
    metadata.create_all(engine)
    print("Database created successfully!")
