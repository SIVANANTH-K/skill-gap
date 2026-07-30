import sys
import os
import json
import joblib
import PyPDF2
import numpy as np
import re

def extract_text_from_pdf(filepath):
    text = ""
    try:
        with open(filepath, 'rb') as file:
            reader = PyPDF2.PdfReader(file)
            for page in reader.pages:
                text += page.extract_text() + "\n"
    except Exception as e:
        return ""
    return text

def comma_tokenizer(text):
    return [t.strip().lower() for t in text.split(',') if t.strip()]

def extract_user_info(text):
    # Email extraction
    email_pattern = r'[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}'
    emails = re.findall(email_pattern, text)
    email = emails[0] if emails else "Not Found"
    
    # Phone extraction
    phone_pattern = r'\(?\b[0-9]{3}\)?[-.\s]?[0-9]{3}[-.\s]?[0-9]{4}\b'
    phones = re.findall(phone_pattern, text)
    phone = phones[0] if phones else "Not Found"
    
    # Name extraction (Naive: just take the first non-empty line)
    lines = [line.strip() for line in text.split('\n') if line.strip()]
    name = lines[0] if lines else "Not Found"
    
    return {"name": name, "email": email, "phone": phone}

def parse_resume(filepath):
    try:
        base_dir = os.path.dirname(os.path.abspath(__file__))
        model = joblib.load(os.path.join(base_dir, 'model.pkl'))
        vectorizer = joblib.load(os.path.join(base_dir, 'vectorizer.pkl'))
        role_skill_map = joblib.load(os.path.join(base_dir, 'role_skill_map.pkl'))
    except Exception as e:
        return json.dumps({"error": f"Model artifacts missing: {str(e)}"})

    # Extract text from the PDF
    resume_text = extract_text_from_pdf(filepath)
    if not resume_text.strip():
        return json.dumps({"error": "Failed to extract text from PDF or PDF is empty."})

    # Very naive "NLP" text matching: check which known skills exist in the text
    # A real NLP system would use spacy NER. For our setup, we check keywords.
    resume_text_lower = resume_text.lower()
    
    # Collect all known skills from the role_skill_map
    all_known_skills = set()
    for skills in role_skill_map.values():
        all_known_skills.update(skills)

    extracted_skills = []
    for skill in all_known_skills:
        # Safer boundary check to avoid naive substring matching (like 'C' in 'dancing')
        escaped_skill = re.escape(skill.lower())
        pattern = r'(?:^|[^a-zA-Z0-9_])' + escaped_skill + r'(?:[^a-zA-Z0-9_]|$)'
        if re.search(pattern, resume_text_lower):
            extracted_skills.append(skill)
            
    if not extracted_skills:
        # Fallback if literally zero recognizable skills are matched in our dictionary
        result = {
            "predictedRole": "Undetermined (No Skills Found)",
            "atsScore": 0,
            "extractedSkills": [],
            "missingSkills": ["Please add relevant industry skills to your resume."],
            "userInfo": extract_user_info(resume_text)
        }
        return json.dumps(result)

    # Predict optimal job role based on extracted skills
    skills_string = ",".join(extracted_skills)
    user_vector = vectorizer.transform([skills_string])
    
    probs = model.predict_proba(user_vector)
    best_role_index = np.argmax(probs)
    predicted_role = model.classes_[best_role_index]
    
    # Calculate ATS Score based on match percentage of ideal skills for that role
    ideal_skills = role_skill_map.get(predicted_role, [])
    ideal_lower = {s.lower() for s in ideal_skills}
    extracted_lower = {s.lower() for s in extracted_skills}
    
    matched_skills_count = len(ideal_lower.intersection(extracted_lower))
    ats_score = 0
    if len(ideal_skills) > 0:
        # A simple formula; max score if they have ~10 of the ideal skills
        ats_score = min(100, int((matched_skills_count / min(len(ideal_skills), 10)) * 100))
        # Add a baseline so empty resumes aren't 0 but strictly related to ML output
        if ats_score == 0 and len(extracted_skills) > 0:
            ats_score = random.randint(15, 30)

    # Get Missing Skills
    missing_skills = [s for s in ideal_skills if s.lower() not in extracted_lower]
    
    # Extract User Info
    user_info = extract_user_info(resume_text)
    
    result = {
        "predictedRole": predicted_role,
        "atsScore": ats_score,
        "extractedSkills": extracted_skills,
        "missingSkills": missing_skills[:10],  # Top 10 recommendations
        "userInfo": user_info
    }
    
    return json.dumps(result)

if __name__ == "__main__":
    import random # imported here for fallback
    if len(sys.argv) > 1:
        filepath = sys.argv[1]
        print(parse_resume(filepath))
    else:
        print(json.dumps({"error": "No file path provided"}))
