import sys
import joblib
import json
import numpy as np

def comma_tokenizer(text):
    return [t.strip().lower() for t in text.split(',') if t.strip()]

def predict_career(user_skills_input):
    try:
        # Load artifacts
        # We assume the script is run from the ml/ directory or paths are relative
        # But for robustness in Node spawn, we might need absolute paths or careful CWD
        # For now assuming CWD is correct or files are local
        model = joblib.load('model.pkl')
        vectorizer = joblib.load('vectorizer.pkl')
        role_skill_map = joblib.load('role_skill_map.pkl')
        
    except FileNotFoundError as e:
        return json.dumps({"error": f"Model files not found: {str(e)}"})

    # Preprocess input
    user_skills_list = [s.strip() for s in user_skills_input.split(',')]
    user_skills_text = user_skills_input # TF-IDF expects a string document
    
    # Vectorize
    user_vector = vectorizer.transform([user_skills_text])
    
    # Predict Role
    # Get probabilities to find confidence
    if hasattr(model, "predict_proba"):
        probs = model.predict_proba(user_vector)
        best_role_index = np.argmax(probs)
        predicted_role = model.classes_[best_role_index]
        confidence_score = float(probs[0][best_role_index]) # Convert numpy float to python float
    else:
        predicted_role = model.predict(user_vector)[0]
        confidence_score = 1.0 # Fallback if no proba
        
    # Recommendation Logic
    ideal_skills = set(role_skill_map.get(predicted_role, []))
    user_skills_set = set(user_skills_list)
    
    # Missing skills = Ideal - User (case insensitive check recommended, simplified here)
    # To do case insensitive:
    user_skills_lower = {s.lower() for s in user_skills_set}
    
    missing_skills = []
    for skill in ideal_skills:
        if skill.lower() not in user_skills_lower:
            missing_skills.append(skill)
            
    # Recommended skills could be simply missing skills, or a subset
    # Let's prioritize missing skills that are most common or just list them
    recommended_skills = missing_skills[:10] # Top 10 missing
    
    result = {
        "predictedRole": predicted_role,
        "confidenceScore": round(confidence_score * 100, 2),
        "missingSkills": missing_skills,
        "recommendedSkills": recommended_skills
    }
    
    return json.dumps(result)

if __name__ == "__main__":
    # Expecting input as a distinct argument "Python, Java, ..."
    if len(sys.argv) > 1:
        user_input = sys.argv[1]
        print(predict_career(user_input))
    else:
        print(json.dumps({"error": "No input skills provided"}))
