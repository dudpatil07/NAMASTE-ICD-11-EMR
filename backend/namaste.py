import os
import csv
import re
from rapidfuzz import fuzz

DATA_PATH = os.path.join(os.path.dirname(__file__), 'data', 'namaste.csv')

def load_namaste_data():
    try:
        with open(DATA_PATH, 'r', encoding='utf-8') as f:
            return list(csv.DictReader(f))
    except FileNotFoundError:
        print(f"WARNING: Dataset not found at {DATA_PATH}")
        return []

NAMASTE_DATA = load_namaste_data()

def search_namaste(term, match_threshold=60):
    query = term.lower().strip()
    if not query:
        return []

    results = []
    for item in NAMASTE_DATA:
        code = item.get("code", "")
        traditional = str(item.get("term", "")).lower()
        english = str(item.get("english_term", "")).lower()

        english_words = [
            w.strip()
            for w in re.split(r'[/,()\-\s]', english)
            if w.strip()
        ]

        is_exact_match = (
            query in traditional
            or query in english
            or any(query == word for word in english_words)
        )

        if is_exact_match:
            score = 100.0
        else:
            score_trad = fuzz.token_set_ratio(query, traditional)
            score_eng = fuzz.token_set_ratio(query, english)

            word_scores = [
                fuzz.ratio(query, word)
                for word in english_words
            ] if english_words else [0]

            score_words = max(word_scores)
            score = max(score_trad, score_eng, score_words)

        if score >= match_threshold:
            results.append({
                "code": code,
                "term": item.get("term"),
                "english_term": item.get("english_term"),
                "system": item.get("ayush_system"),
                "icd11_code": item.get("icd11_code"),
                "icd11_term": item.get("icd11_term"),
                "score": score
            })

    results.sort(key=lambda x: x["score"], reverse=True)
    return results

def get_namaste_by_id(code):
    if not code:
        return None
    code_upper = str(code).strip().upper()
    for item in NAMASTE_DATA:
        if item.get("code", "").upper() == code_upper:
            return item
    return None

def normalize_namaste(data):
    if not data:
        return None
    return {
        "system": data.get("ayush_system", "Ayurveda"),
        "code": data.get("code"),
        "term": data.get("term"),
        "english_term": data.get("english_term"),
        "icd11_code": data.get("icd11_code"),
        "icd11_term": data.get("icd11_term"),
        "search_score": 100
    }
