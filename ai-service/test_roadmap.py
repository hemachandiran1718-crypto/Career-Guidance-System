
from learning_roadmap import get_learning_roadmap

student_id = 1
job_id = 1

roadmap = get_learning_roadmap(student_id, job_id)

print("\nPERSONALIZED LEARNING ROADMAP\n")

if roadmap:
    for item in roadmap:
        print("Missing Skill:", item["skill"])
        print("Learning Topics:")

        for topic in item["learning_topics"]:
            print("-", topic)

        print("-" * 40)
else:
    print("No missing skills! You have all the required skills.")
