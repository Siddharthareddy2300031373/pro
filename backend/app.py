from flask import Flask, request, jsonify
from flask_cors import CORS
import pickle
import sqlite3
import os

app = Flask(__name__)
CORS(app)

# Load saved model
model = pickle.load(open("model.pkl", "rb"))
vectorizer = pickle.load(open("vectorizer.pkl", "rb"))

DATABASE = "predictions.db"

def init_db():
    if not os.path.exists(DATABASE):
        conn = sqlite3.connect(DATABASE)
        cursor = conn.cursor()
        cursor.execute("""
            CREATE TABLE predictions (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                text TEXT,
                prediction TEXT,
                confidence REAL,
                risk_level TEXT,
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
            )
        """)
        conn.commit()
        conn.close()

def get_db_connection():
    conn = sqlite3.connect(DATABASE)
    conn.row_factory = sqlite3.Row
    return conn

init_db()

def risk_level(prediction):
    if prediction == "depression":
        return "High Risk"
    elif prediction == "stress":
        return "Medium Risk"
    else:
        return "Low Risk"

@app.route("/api/health")
def health():
    return jsonify({"status": "Backend Running with SQLite"})

@app.route("/api/predict", methods=["POST"])
def predict():
    data = request.get_json()
    text = data.get("text")

    if not text:
        return jsonify({"error": "Text required"}), 400

    vector = vectorizer.transform([text])
    prediction = model.predict(vector)[0]
    confidence = model.predict_proba(vector).max()
    risk = risk_level(prediction)

    conn = get_db_connection()
    cursor = conn.cursor()
    cursor.execute("""
        INSERT INTO predictions (text, prediction, confidence, risk_level)
        VALUES (?, ?, ?, ?)
    """, (text, prediction, confidence, risk))
    conn.commit()
    conn.close()

    return jsonify({
        "prediction": prediction,
        "risk_level": risk,
        "confidence": round(confidence * 100, 2)
    })

@app.route("/api/history")
def history():
    conn = get_db_connection()
    cursor = conn.cursor()
    cursor.execute("SELECT * FROM predictions ORDER BY created_at DESC")
    rows = cursor.fetchall()
    conn.close()
    return jsonify([dict(row) for row in rows])

if __name__ == "__main__":
    app.run(debug=True)