
import os
from resume_parser import extract_resume_text
from skill_extractor import extract_skills
from db_config import get_db_connection

STUDENT_ID = 4

file_path = os.path.join(
    os.path.dirname(os.path.abspath(__file__)),
    "uploads",
    "My resume.pdf"
)

resume_text = extract_resume_text(file_path)
extracted_skills = extract_skills(resume_text)

connection = get_db_connection()
cursor = connection.cursor()

for skill in extracted_skills:

    cursor.execute(
        "SELECT skill_id FROM skills WHERE skill_name = %s",
        (skill,)
    )

    result = cursor.fetchone()

    if result:
        skill_id = result[0]

        cursor.execute("""
            INSERT INTO student_skills
            (student_id, skill_id, proficiency_level)
            VALUES (%s, %s, %s)
            ON DUPLICATE KEY UPDATE
            proficiency_level = VALUES(proficiency_level)
        """, (STUDENT_ID, skill_id, "Not Assessed"))

connection.commit()

print("Skills saved successfully!")
print("Student ID:", STUDENT_ID)
print("Total skills saved:", len(extracted_skills))

cursor.close()
connection.close()
