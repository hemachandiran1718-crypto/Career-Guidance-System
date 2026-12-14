
import os
from pypdf import PdfReader

def extract_resume_text(file_path):

    if not os.path.exists(file_path):
        raise FileNotFoundError("Resume file not found")

    reader = PdfReader(file_path)

    extracted_text = ""

    for page in reader.pages:
        page_text = page.extract_text()

        if page_text:
            extracted_text += page_text + "\n"

    return extracted_text
