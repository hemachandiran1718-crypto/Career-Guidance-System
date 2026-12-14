
from db_config import get_db_connection

def get_job_recommendations(student_id):

    connection = get_db_connection()
    cursor = connection.cursor(dictionary=True)

    query = """
        SELECT
            j.job_id,
            j.job_title,
            j.company_name,
            COUNT(js.skill_id) AS total_required_skills,
            SUM(
                CASE
                    WHEN ss.skill_id IS NOT NULL THEN 1
                    ELSE 0
                END
            ) AS matching_skills,
            ROUND(
                SUM(
                    CASE
                        WHEN ss.skill_id IS NOT NULL THEN 1
                        ELSE 0
                    END
                ) * 100.0 / COUNT(js.skill_id),
                2
            ) AS match_percentage,
            COALESCE(
                GROUP_CONCAT(
                    CASE
                        WHEN ss.skill_id IS NULL THEN s.skill_name
                    END
                    ORDER BY s.skill_name
                    SEPARATOR ', '
                ),
                'None'
            ) AS missing_skills
        FROM jobs j
        JOIN job_skills js
            ON j.job_id = js.job_id
        JOIN skills s
            ON js.skill_id = s.skill_id
        LEFT JOIN student_skills ss
            ON js.skill_id = ss.skill_id
            AND ss.student_id = %s
        GROUP BY
            j.job_id,
            j.job_title,
            j.company_name
        ORDER BY match_percentage DESC
    """

    cursor.execute(query, (student_id,))
    recommendations = cursor.fetchall()

    cursor.close()
    connection.close()

    return recommendations


def get_skill_gap(student_id, job_id):

    connection = get_db_connection()
    cursor = connection.cursor(dictionary=True)

    query = """
        SELECT
            s.skill_name
        FROM job_skills js
        JOIN skills s
            ON js.skill_id = s.skill_id
        LEFT JOIN student_skills ss
            ON js.skill_id = ss.skill_id
            AND ss.student_id = %s
        WHERE js.job_id = %s
        AND ss.skill_id IS NULL
        ORDER BY s.skill_name
    """

    cursor.execute(query, (student_id, job_id))
    missing_skills = cursor.fetchall()

    cursor.close()
    connection.close()

    return [skill["skill_name"] for skill in missing_skills]
