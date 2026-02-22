import pandas as pd
import pickle
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.linear_model import LogisticRegression

data = {
    "text": [
        "I feel so sad and alone",
        "Life is beautiful and I am happy",
        "Too much pressure from exams",
        "I feel hopeless and tired",
        "I am excited about my future",
        "College stress is killing me",
        "I feel confident and motivated"
    ],
    "label": [
        "depression",
        "normal",
        "stress",
        "depression",
        "normal",
        "stress",
        "normal"
    ]
}

df = pd.DataFrame(data)

vectorizer = TfidfVectorizer(ngram_range=(1,2))
X = vectorizer.fit_transform(df["text"])
y = df["label"]

model = LogisticRegression(max_iter=500)
model.fit(X, y)

pickle.dump(model, open("model.pkl", "wb"))
pickle.dump(vectorizer, open("vectorizer.pkl", "wb"))

print("Model saved successfully!")