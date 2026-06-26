import pandas as pd
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.metrics.pairwise import cosine_similarity

# Load FAQ dataset
faq = pd.read_csv("faq.csv")

questions = faq["Question"].tolist()
answers = faq["Answer"].tolist()

# Convert questions into vectors
vectorizer = TfidfVectorizer()
question_vectors = vectorizer.fit_transform(questions)


def get_response(user_query):
    user_vector = vectorizer.transform([user_query])

    similarity = cosine_similarity(user_vector, question_vectors)

    best_match = similarity.argmax()
    score = similarity.max()

    if score < 0.3:
        return "Sorry, I couldn't understand your question. Please try asking something else."

    return answers[best_match]