
import os
import secrets
import hmac

from datetime import timedelta
from functools import wraps
from dotenv import load_dotenv

from flask import (
    request, session, redirect, url_for,
    render_template, jsonify, abort
)

from werkzeug.security import check_password_hash


# Protect administrator pages
def admin_required(function):
    @wraps(function)
    def wrapper(*args, **kwargs):

        if not session.get("admin_logged_in"):

            if request.path == "/results":
                # Browsers advertise HTML on navigation. API clients still receive a JSON error.
                accepts = request.accept_mimetypes
                if accepts["text/html"] > accepts["application/json"]:
                    return redirect(url_for("admin_login", view="results"))
                return jsonify({"error": "Unauthorized"}), 401

            return redirect(url_for("admin_login"))

        return function(*args, **kwargs)

    return wrapper


def init_admin(app):

    load_dotenv()

    # Flask signs the session cookie and applies a 30-minute lifetime to permanent sessions.
    app.config.update(
        SECRET_KEY=os.environ["QUIZ_SECRET_KEY"],
        SESSION_COOKIE_HTTPONLY=True,
        SESSION_COOKIE_SAMESITE="Lax",
        SESSION_COOKIE_SECURE=os.getenv("QUIZ_HTTPS") == "1",
        PERMANENT_SESSION_LIFETIME=timedelta(minutes=30)
    )

    password_hash = os.environ["QUIZ_ADMIN_PASSWORD_HASH"]

    def csrf_token():
        if "csrf_token" not in session:
            session["csrf_token"] = secrets.token_urlsafe(32)

        return session["csrf_token"]

    # Match the hidden form token to this session before processing a login or logout.
    def verify_csrf():
        expected = session.get("csrf_token", "")
        received = request.form.get("csrf_token", "")

        if not expected or not hmac.compare_digest(
            expected.encode(), received.encode()
        ):
            abort(400)

    @app.route("/admin/login", methods=["GET", "POST"])
    def admin_login():

        error = None

        if request.method == "POST":

            verify_csrf()

            username = request.form.get("username", "")
            password = request.form.get("password", "")

            # Check the submitted password against the stored hash before starting an admin session.
            if username == "admin" and check_password_hash(
                password_hash, password
            ):
                session.clear()
                session["admin_logged_in"] = True
                session.permanent = True

                if request.args.get("view") == "results":
                    return redirect(url_for("results"))
                return redirect("/dashboard")

            error = "Invalid username or password."

        return render_template(
            "admin_login.html",
            error=error,
            csrf_token=csrf_token()
        )

    @app.route("/admin/logout", methods=["GET", "POST"])
    @admin_required
    def admin_logout():

        if request.method == "POST":
            verify_csrf()
            session.clear()
            return redirect(url_for("admin_login"))

        return render_template(
            "admin_login.html",
            logout=True,
            csrf_token=csrf_token()
        )

    # Tell browsers to avoid storing private admin responses in their cache.
    @app.after_request
    def prevent_admin_cache(response):
        if request.path.startswith("/admin/") or request.path in (
            "/dashboard", "/results"
        ):
            response.headers["Cache-Control"] = "no-store"

        return response
