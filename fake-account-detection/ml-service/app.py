from flask import Flask, request, jsonify
from flask_cors import CORS

app = Flask(__name__)
CORS(app)

@app.route("/predict", methods=["POST"])
def predict():
    data = request.get_json()

    followers = int(data.get("followers", 0))
    following = int(data.get("following", 0))
    posts = int(data.get("posts", 0))
    profile_pic = data.get("profilePic", "no").lower()

    risk_score = 0

    if followers < 50:
        risk_score += 30
    if following > followers * 5 and following > 100:
        risk_score += 25
    if posts < 5:
        risk_score += 25
    if profile_pic == "no":
        risk_score += 20

    label = "Fake/Suspicious" if risk_score >= 50 else "Real/Low Risk"

    return jsonify({
        "riskScore": risk_score,
        "prediction": label,
        "reason": "Prediction based on followers, following ratio, post count, and profile picture availability."
    })

if __name__ == "__main__":
    app.run(port=8001, debug=True)
