
from db_config import get_db_connection

learning_resources = {
    "Java": [
        "Java Fundamentals",
        "Object-Oriented Programming",
        "Java Collections",
        "Java Projects"
    ],
    "Python": [
        "Python Basics",
        "Functions and Modules",
        "Object-Oriented Programming",
        "Python Projects"
    ],
    "SQL": [
        "SQL Basics",
        "Joins and Subqueries",
        "Database Design",
        "Advanced SQL"
    ],
    "React": [
        "React Fundamentals",
        "Components and Props",
        "State and Hooks",
        "React Projects"
    ],
    "Spring Boot": [
        "Introduction to Spring Framework",
        "Spring Boot Fundamentals",
        "REST API Development",
        "Spring Data JPA"
    ],
    "Machine Learning": [
        "Machine Learning Fundamentals",
        "Regression and Classification",
        "Model Training",
        "Machine Learning Projects"
    ],
    "HTML": [
        "HTML Fundamentals",
        "Forms and Tables",
        "Semantic HTML",
        "HTML Projects"
    ],
    "CSS": [
        "CSS Fundamentals",
        "Flexbox and Grid",
        "Responsive Design",
        "CSS Projects"
    ],
    "JavaScript": [
        "JavaScript Fundamentals",
        "DOM Manipulation",
        "Events and Functions",
        "ES6 Concepts"
    ],
    "Data Structures": [
        "Arrays and Strings",
        "Linked Lists",
        "Stacks and Queues",
        "Trees and Graphs"
    ]
}


def get_learning_roadmap(student_id, job_id):

    connection = get_db_connection()
    cursor = connection.cursor(dictionary=True)

    query = """
        SELECT s.skill_name
        FROM job_skills js
        JOIN skills s
            ON js.skill_id = s.skill_id
        LEFT JOIN student_skills ss
            ON js.skill_id = ss.skill_id
            AND ss.student_id = %s
        WHERE js.job_id = %s
        AND ss.skill_id IS NULL
    """

    cursor.execute(query, (student_id, job_id))
    missing_skills = cursor.fetchall()

    cursor.close()
    connection.close()

    roadmap = []

    for skill in missing_skills:

        skill_name = skill["skill_name"]

        topics = learning_resources.get(
            skill_name,
            ["Learn " + skill_name + " fundamentals",
             "Practice " + skill_name,
             "Build a project using " + skill_name]
        )

        roadmap.append({
            "skill": skill_name,
            "learning_topics": topics
        })

    return roadmap
