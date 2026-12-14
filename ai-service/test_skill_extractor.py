
import os
from resume_parser import extract_resume_text
from skill_extractor import extract_skills

file_path = os.path.join(
    os.path.dirname(os.path.abspath(__file__)),
    "uploads",
    "My resume.pdf"
)

resume_text = extract_resume_text(file_path)

extracted_skills = extract_skills(resume_text)

print("\nAUTOMATICALLY EXTRACTED SKILLS\n")

if extracted_skills:
    for skill in extracted_skills:
        print("-", skill)

    print("\nTOTAL SKILLS FOUND:", len(extracted_skills))
else:
    print("No matching skills found.")
