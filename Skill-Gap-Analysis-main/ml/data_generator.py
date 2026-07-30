import pandas as pd
import random
import joblib
import json
import os

# Define comprehensively expanded skill sets
roles_skills = {
    "Data Scientist": ["Python", "R", "NumPy", "Pandas", "SciPy", "Scikit-Learn", "TensorFlow", "PyTorch", "SQL", "NoSQL", "Hadoop", "Spark", "Tableau", "Power BI", "Data Visualization", "Statistics", "Probability", "Feature Engineering", "AWS", "GCP", "Azure"],
    "Frontend Developer": ["HTML", "CSS", "JavaScript", "TypeScript", "React", "Angular", "Vue", "Next.js", "Redux", "Tailwind CSS", "Bootstrap", "Responsive Design", "REST API", "Webpack", "Figma"],
    "Backend Developer": ["Node.js", "Express.js", "Django", "Flask", "FastAPI", "REST API", "Microservices", "SQL", "PostgreSQL", "MongoDB", "Redis", "Authentication (JWT, OAuth)", "Docker", "Linux", "AWS"],
    "DevOps Engineer": ["Linux", "Shell Scripting", "Git", "GitHub", "Docker", "Kubernetes", "Jenkins", "GitHub Actions", "Terraform", "Ansible", "AWS", "GCP", "Azure", "CI/CD", "Monitoring (Prometheus, Grafana)", "Networking Fundamentals"],
    "Full Stack Developer": ["HTML", "CSS", "JavaScript", "TypeScript", "React", "Angular", "Node.js", "Express.js", "Django", "REST API", "SQL", "MongoDB", "Git", "Docker", "Linux", "AWS", "Microservices", "Webpack"],
    "Mobile App Developer": ["Kotlin", "Java", "Swift", "Flutter", "React Native", "Dart", "Firebase", "REST API", "SQLite", "UI/UX Principles", "Push Notifications"],
    "Cloud Architect": ["AWS", "Azure", "GCP", "Docker", "Kubernetes", "Terraform", "Ansible", "Networking", "Virtualization", "Load Balancing", "VPC", "CDN", "Distributed Systems", "Security", "IAM", "CI/CD"],
    "Cybersecurity Analyst": ["Network Security", "Linux", "Windows Security", "Vulnerability Assessment", "Penetration Testing", "Ethical Hacking", "SIEM Tools", "Cryptography", "Python", "Firewalls", "IDS/IPS", "OWASP Top 10"],
    "UI/UX Designer": ["Figma", "Adobe XD", "Wireframing", "Prototyping", "User Research", "User Flows", "Design Thinking", "Typography", "Color Theory", "Usability Testing", "Responsive Design"],
    "Product Manager": ["Product Strategy", "Market Research", "Agile", "Scrum", "User Stories", "Roadmapping", "Data Analysis", "Competitive Analysis", "Stakeholder Communication", "UI/UX Basics"],
    "Marketing Specialist": ["SEO", "SEM", "Google Analytics", "Social Media Marketing", "Content Strategy", "Copywriting", "Email Marketing", "Branding", "PPC Ads", "CRM Tools"],
    "Financial Analyst": ["Excel", "Financial Modeling", "Accounting", "Forecasting", "Budgeting", "SQL", "Power BI", "Tableau", "Market Research", "Statistics", "Reporting"],
    "Human Resources (HR)": ["Recruitment", "Talent Sourcing", "Interviewing", "Onboarding", "HRMS", "ATS Tools", "Payroll Basics", "Conflict Resolution", "Compliance", "Performance Management"],
    "Sales Executive": ["Lead Generation", "Negotiation", "Communication", "CRM Tools", "Client Relationship Management", "Product Knowledge", "Market Understanding", "Presentation Skills"],
    "Mechanical Engineer": ["AutoCAD", "SolidWorks", "CATIA", "Thermodynamics", "Fluid Mechanics", "Manufacturing Processes", "Material Science", "MATLAB", "ANSYS", "Quality Control"],
    "Educator / Teacher": ["Subject Expertise", "Lesson Planning", "Classroom Management", "Communication", "Assessment", "Evaluation", "LMS Tools", "Student Engagement"],
    "Software Engineer": ["Data Structures", "Algorithms", "Java", "Python", "C++", "SQL", "Git", "REST API", "Debugging", "SDLC", "Object-Oriented Programming", "Cloud Basics"]
}

def generate_dataset(num_samples=5000):
    data = []
    
    for _ in range(num_samples):
        role = random.choice(list(roles_skills.keys()))
        all_skills = roles_skills[role]
        
        # Select a random subset of skills for this entry (simulate different experience levels)
        num_skills = random.randint(3, len(all_skills))
        selected_skills = random.sample(all_skills, num_skills)
        
        # Introduce some noise/overlapping skills occasionally
        if random.random() < 0.1:
            other_role = random.choice(list(roles_skills.keys()))
            if other_role != role:
                noise_skill = random.choice(roles_skills[other_role])
                if noise_skill not in selected_skills:
                    selected_skills.append(noise_skill)
        
        data.append({
            "Role": role,
            "Skills": ", ".join(selected_skills)
        })
        
    df = pd.DataFrame(data)
    return df

# Create dynamic jobs JSON for backend use
def generate_mock_jobs_db():
    base_dir = os.path.dirname(os.path.abspath(__file__))
    backend_path = os.path.join(base_dir, '..', 'backend', 'jobs_db.json')
    
    # Realistic jobs pool. Some roles might have empty arrays to simulate "No Jobs Available"
    jobs = [
        {"role": "Data Scientist", "company": "Google", "location": "Remote", "url": "https://careers.google.com"},
        {"role": "Software Engineer", "company": "Microsoft", "location": "Redmond, WA", "url": "https://careers.microsoft.com"},
        {"role": "Data Scientist", "company": "OpenAI", "location": "San Francisco, CA", "url": "https://openai.com/careers"},
        {"role": "Frontend Developer", "company": "Meta", "location": "Remote", "url": "https://metacareers.com"},
        {"role": "Backend Developer", "company": "Stripe", "location": "Seattle, WA", "url": "https://stripe.com/jobs"},
        {"role": "Backend Developer", "company": "Uber", "location": "New York, NY", "url": "https://uber.com/careers"},
        {"role": "Cloud Architect", "company": "Amazon Web Services", "location": "Austin, TX", "url": "https://amazon.jobs"},
        {"role": "Marketing Specialist", "company": "HubSpot", "location": "Boston, MA", "url": "https://hubspot.com/careers"},
        {"role": "Marketing Specialist", "company": "Nike", "location": "Portland, OR", "url": "https://jobs.nike.com"},
        {"role": "Financial Analyst", "company": "Goldman Sachs", "location": "New York, NY", "url": "https://goldmansachs.com/careers"},
        {"role": "Human Resources (HR)", "company": "LinkedIn", "location": "Sunnyvale, CA", "url": "https://careers.linkedin.com"},
        {"role": "Sales Executive", "company": "Salesforce", "location": "Chicago, IL", "url": "https://salesforce.com/company/careers"},
        {"role": "Mechanical Engineer", "company": "Tesla", "location": "Fremont, CA", "url": "https://tesla.com/careers"}
        # Notice: DevOps, Mobile, UI/UX, Product Manager, Educator are omitted to test "0 jobs available" logic!
    ]
    
    with open(backend_path, 'w') as f:
        json.dump(jobs, f, indent=4)


if __name__ == "__main__":
    df = generate_dataset()
    df.to_csv("job_skills_dataset.csv", index=False)
    print("Dataset generated successfully: job_skills_dataset.csv")
    
    generate_mock_jobs_db()
    print("Backend dynamic jobs DB generated successfully.")
