
import os
from resume_parser import extract_resume_text

file_path = os.path.join(
    os.path.dirname(os.path.abspath(__file__)),
    "uploads",
    "My resume.pdf"
)

print("Checking file:", file_path)
print("File exists:", os.path.exists(file_path))

resume_text = extract_resume_text(file_path)

print("\nEXTRACTED RESUME TEXT\n")
print(resume_text)

print("\nTOTAL CHARACTERS:", len(resume_text))
