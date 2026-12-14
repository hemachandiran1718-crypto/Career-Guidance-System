from recommendation import get_skill_gap

student_id = 1
job_id = 3

missing_skills = get_skill_gap(student_id, job_id)

print("STUDENT ID:", student_id)
print("JOB ID:", job_id)
print("MISSING SKILLS:", missing_skills)

if missing_skills:
    print("SKILL GAPS FOUND!")
else:
    print("NO SKILL GAPS! ALL REQUIRED SKILLS ARE AVAILABLE.")