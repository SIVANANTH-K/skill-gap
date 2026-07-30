import pandas as pd
import joblib
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.model_selection import train_test_split
from sklearn.ensemble import RandomForestClassifier
from sklearn.metrics import accuracy_score, classification_report
import os

def comma_tokenizer(text):
    return [t.strip().lower() for t in text.split(',') if t.strip()]

def train_model():
    print("Loading dataset...")
    try:
        df = pd.read_csv("job_skills_dataset.csv")
    except FileNotFoundError:
        print("Error: job_skills_dataset.csv not found. Run data_generator.py first.")
        return

    # Preprocessing
    # Ensure 'Skills' column is string and drop NaNs
    df['Skills'] = df['Skills'].fillna('').astype(str)
    
    X = df['Skills']
    y = df['Role']

    # Vectorization
    print("Vectorizing skills...")
    # Using a custom tokenizer to prevent scikit-learn from destroying punctuation
    # like C++, C#, .NET, Node.js and dropping single letters like R and C.
    vectorizer = TfidfVectorizer(max_features=1000, tokenizer=comma_tokenizer, token_pattern=None, lowercase=False)
    X_vectorized = vectorizer.fit_transform(X)

    # Train-test split
    X_train, X_test, y_train, y_test = train_test_split(X_vectorized, y, test_size=0.2, random_state=42)

    # Model training
    print("Training Random Forest Classifier...")
    model = RandomForestClassifier(n_estimators=100, random_state=42)
    model.fit(X_train, y_train)

    # Evaluation
    y_pred = model.predict(X_test)
    accuracy = accuracy_score(y_test, y_pred)
    print(f"Model Accuracy: {accuracy * 100:.2f}%")
    print("\nClassification Report:\n", classification_report(y_test, y_pred))

    # Saving artifacts
    print("Saving model and vectorizer...")
    joblib.dump(model, 'model.pkl')
    joblib.dump(vectorizer, 'vectorizer.pkl')
    
    # Save a mapping of roles to all their possible skills for recommendation logic
    # We aggregate all skills seen for a role in the dataset
    role_skill_map = {}
    for role in df['Role'].unique():
        role_skills_series = df[df['Role'] == role]['Skills']
        all_skills_text = " ".join(role_skills_series)
        # Simple extraction based on comma separation in our dataset
        # We need to be careful to extract unique skills properly
        # A better way is to iterate and split
        unique_skills = set()
        for skills_str in role_skills_series:
            skills_list = [s.strip() for s in skills_str.split(',')]
            unique_skills.update(skills_list)
        role_skill_map[role] = list(unique_skills)
        
    joblib.dump(role_skill_map, 'role_skill_map.pkl')
    
    print("Training complete. Artifacts saved.")

if __name__ == "__main__":
    train_model()
