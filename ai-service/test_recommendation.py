
from recommendation import get_job_recommendations

student_id = 2

recommendations = get_job_recommendations(student_id)

print("\nJOB RECOMMENDATIONS\n")

for job in recommendations:
    print("Job:", job["job_title"])
    print("Company:", job["company_name"])
    print("Matching Skills:", job["matching_skills"])
    print("Total Required Skills:", job["total_required_skills"])
    print("Match Percentage:", str(job["match_percentage"]) + "%")
    print("-" * 40)
