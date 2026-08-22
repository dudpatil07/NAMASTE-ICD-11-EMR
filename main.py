from namaste import search_namaste, get_namaste_by_id, normalize_namaste
from icd11 import search_icd11, normalize_icd11
from mapper import map_terms

def integrate(term):
    namaste_results = search_namaste(term)

    if not namaste_results:
        return {
            "query": term,
            "namaste": None,
            "icd11": None,
            "mapping": None,
            "status": "not_found"
        }

    best_match = namaste_results[0]
    namaste_raw = get_namaste_by_id(best_match["code"])
    namaste = normalize_namaste(namaste_raw)
    namaste["search_score"] = best_match["score"]

    # Try live WHO ICD-11 API search
    icd11_raw = search_icd11(namaste["english_term"])
    icd11 = normalize_icd11(icd11_raw)

    # Fallback to local CSV mapped codes if WHO API is unreachable or returns None
    if not icd11 and namaste.get("icd11_code"):
        icd11 = {
            "system": "ICD-11",
            "code": namaste.get("icd11_code"),
            "term": namaste.get("icd11_term"),
            "score": namaste["search_score"]
        }

    mapping = map_terms(namaste, icd11)

    return {
        "query": term,
        "namaste": namaste,
        "icd11": icd11,
        "mapping": mapping,
        "status": "success"
    }

if __name__ == "__main__":
    print("--- Integration Terminal ---")
    while True:
        user_input = input("\nEnter search term (or 'exit' to quit): ").strip()
        if user_input.lower() == 'exit':
            break
        if user_input:
            result = integrate(user_input)
            print("\nRESULT:")
            print(result)
