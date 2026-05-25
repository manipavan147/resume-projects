from flask import Flask, request, jsonify
from flask_cors import CORS
import re

app = Flask(__name__)
CORS(app)

SKILLS = [
    "html", "css", "javascript", "react", "node", "express", "python",
    "mysql", "mongodb", "rest api", "jwt", "bootstrap", "git", "github",
    "machine learning", "nlp", "scikit-learn", "flask"
]

def clean(text):
    return re.sub(r"[^a-zA-Z0-9+#. ]", " ", text.lower())

@app.route("/analyze", methods=["POST"])
def analyze():
    data = request.get_json()
    resume_text = clean(data.get("resumeText", ""))
    job_description = clean(data.get("jobDescription", ""))

    required_skills = [skill for skill in SKILLS if skill in job_description]
    matched_skills = [skill for skill in required_skills if skill in resume_text]
    missing_skills = [skill for skill in required_skills if skill not in resume_text]

    score = 0
    if required_skills:
        score = round((len(matched_skills) / len(required_skills)) * 100)

    suggestions = []
    if missing_skills:
        suggestions.append("Add missing skills: " + ", ".join(missing_skills))
    if "project" not in resume_text:
        suggestions.append("Add project details with tools, features, and impact.")
    if "achievement" not in resume_text:
        suggestions.append("Add measurable achievements or outcomes.")

    return jsonify({
        "atsScore": score,
        "matchedSkills": matched_skills,
        "missingSkills": missing_skills,
        "suggestions": suggestions or ["Resume is well aligned with the job description."]
    })

if __name__ == "__main__":
    app.run(port=8000, debug=True)
