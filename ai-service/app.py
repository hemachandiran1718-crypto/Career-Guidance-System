
import os
import uuid
import logging

from flask import Flask, jsonify, request
from flask_cors import CORS
from werkzeug.utils import secure_filename

from resume_parser import extract_resume_text
from skill_extractor import extract_skills
from db_config import get_db_connection
from recommendation import get_job_recommendations, get_skill_gap
from learning_roadmap import get_learning_roadmap


# Application configuration
app = Flask(__name__)

app.config["MAX_CONTENT_LENGTH"] = 5 * 1024 * 1024

CORS(
    app,
    resources={
        r"/*": {
            "origins": ["http://localhost:5173"]
        }
    }
)

logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)


# Home route
@app.route("/")
def home():
    return jsonify({
        "message": "Career Guidance AI Service is running!",
        "status": "Success"
    })


# Health check
@app.route("/health")
def health():
    return jsonify({
        "service": "AI Career Recommendation",
        "status": "Healthy"
    })


# Job recommendations
@app.route("/recommend/<int:student_id>", methods=["GET"])
def recommend(student_id):
    try:
        recommendations = get_job_recommendations(student_id)

        return jsonify({
            "student_id": student_id,
            "total_jobs": len(recommendations),
            "recommendations": recommendations
        })

    except Exception:
        logger.exception("Job recommendation failed")

        return jsonify({
            "error": "Unable to generate job recommendations"
        }), 500


# Skill gap analysis
@app.route("/skill-gap/<int:student_id>/<int:job_id>", methods=["GET"])
def skill_gap(student_id, job_id):
    try:
        missing_skills = get_skill_gap(student_id, job_id)

        return jsonify(missing_skills)

    except Exception:
        logger.exception("Skill gap analysis failed")

        return jsonify({
            "error": "Unable to analyze skill gaps"
        }), 500


# Learning roadmap
@app.route("/roadmap/<int:student_id>/<int:job_id>", methods=["GET"])
def roadmap(student_id, job_id):
    try:
        learning_plan = get_learning_roadmap(student_id, job_id)

        return jsonify({
            "student_id": student_id,
            "job_id": job_id,
            "roadmap": learning_plan
        })

    except Exception:
        logger.exception("Learning roadmap generation failed")

        return jsonify({
            "error": "Unable to generate learning roadmap"
        }), 500


# Resume upload and skill extraction
@app.route("/upload-resume/<int:student_id>", methods=["POST"])
def upload_resume(student_id):

    if "resume" not in request.files:
        return jsonify({
            "error": "No resume file provided"
        }), 400

    file = request.files["resume"]

    if not file.filename:
        return jsonify({
            "error": "No file selected"
        }), 400

    if not file.filename.lower().endswith(".pdf"):
        return jsonify({
            "error": "Only PDF files are allowed"
        }), 400

    # Verify PDF file signature
    if file.read(5) != b"%PDF-":
        return jsonify({
            "error": "Invalid PDF file"
        }), 400

    file.seek(0)

    connection = None
    cursor = None
    file_path = None

    try:
        # Check student before saving the uploaded file
        connection = get_db_connection()
        cursor = connection.cursor()

        cursor.execute(
            "SELECT student_id FROM students WHERE student_id = %s",
            (student_id,)
        )

        if cursor.fetchone() is None:
            return jsonify({
                "error": "Student not found"
            }), 404

        # Create upload directory
        upload_folder = os.path.join(
            os.path.dirname(os.path.abspath(__file__)),
            "uploads"
        )

        os.makedirs(upload_folder, exist_ok=True)

        # Generate a unique filename to prevent overwriting
        original_filename = secure_filename(file.filename)

        if not original_filename:
            return jsonify({
                "error": "Invalid filename"
            }), 400

        filename = f"{uuid.uuid4().hex}_{original_filename}"
        file_path = os.path.join(upload_folder, filename)

        # Save PDF
        file.save(file_path)

        # Extract resume text and skills
        resume_text = extract_resume_text(file_path)

        if not resume_text.strip():
            raise ValueError("The uploaded PDF contains no extractable text")

        extracted_skills = extract_skills(resume_text)

        # Save resume information
        cursor.execute(
            """
            INSERT INTO resumes (student_id, file_name, file_path)
            VALUES (%s, %s, %s)
            """,
            (student_id, filename, file_path)
        )

        # Save extracted skills
        for skill in extracted_skills:

            cursor.execute(
                "SELECT skill_id FROM skills WHERE skill_name = %s",
                (skill,)
            )

            result = cursor.fetchone()

            if result:
                skill_id = result[0]

                cursor.execute(
                    """
                    INSERT INTO student_skills
                    (student_id, skill_id, proficiency_level)
                    VALUES (%s, %s, %s)
                    ON DUPLICATE KEY UPDATE
                    proficiency_level = VALUES(proficiency_level)
                    """,
                    (student_id, skill_id, "Not Assessed")
                )

        connection.commit()

        return jsonify({
            "message": "Resume uploaded and skills extracted successfully",
            "student_id": student_id,
            "total_skills": len(extracted_skills),
            "extracted_skills": extracted_skills
        })

    except Exception:
        if connection:
            try:
                connection.rollback()
            except Exception:
                logger.exception("Database rollback failed")

        # Remove uploaded file if processing or database saving fails
        if file_path and os.path.exists(file_path):
            try:
                os.remove(file_path)
            except OSError:
                logger.exception("Uploaded file cleanup failed")

        logger.exception("Resume upload failed")

        return jsonify({
            "error": "Unable to process resume. Please try again."
        }), 500

    finally:
        if cursor:
            cursor.close()

        if connection:
            connection.close()


# File size error handler
@app.errorhandler(413)
def file_too_large(error):
    return jsonify({
        "error": "File size exceeds the 5 MB limit"
    }), 413


# Start Flask application
if __name__ == "__main__":
    app.run(
        host="127.0.0.1",
        port=5000,
        debug=False
    )
