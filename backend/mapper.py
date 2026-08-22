def clean_text(text):
    if not text:
        return ""
    return text.lower().strip().replace(" ", "")

def map_terms(namaste, icd11):
    if not namaste:
        return None

    namaste_term = clean_text(namaste.get("english_term", ""))
    icd11_term = clean_text(icd11.get("term", "")) if icd11 else ""

    namaste_score = namaste.get("search_score", 0)
    icd11_score = icd11.get("score", 0) if icd11 else 0

    if icd11 and namaste_term == icd11_term:
        status = "exact"
        confidence = 1.0
    elif icd11 and namaste_term.replace("ou", "o") == icd11_term.replace("ou", "o"):
        status = "normalized"
        confidence = 0.95
    elif icd11:
        status = "partial"
        confidence = 0.50
    else:
        status = "unmatched_external"
        confidence = 0.0

    return {
        "namaste_code": namaste.get("code"),
        "namaste_term": namaste.get("term"),
        "icd11_code": icd11.get("code") if icd11 else namaste.get("icd11_code"),
        "icd11_term": icd11.get("term") if icd11 else namaste.get("icd11_term"),
        "namaste_search_score": namaste_score,
        "icd11_match_score": icd11_score,
        "confidence": confidence,
        "status": status
    }
