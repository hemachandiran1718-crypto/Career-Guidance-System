
from db_config import get_db_connection

def extract_skills(resume_text):

    connection = get_db_connection()
    cursor = connection.cursor(dictionary=True)

    cursor.execute("SELECT skill_name FROM skills")

    database_skills = cursor.fetchall()

    cursor.close()
    connection.close()

    extracted_skills = []

    resume_text = resume_text.lower()

    for skill in database_skills:

        skill_name = skill["skill_name"]

        if skill_name.lower() in resume_text:
            extracted_skills.append(skill_name)

    return extracted_skills
