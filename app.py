import os
import json
from flask import Flask, jsonify, request
from flask_cors import CORS
from thefuzz import process

app = Flask(__name__)
CORS(app)

def load_data():
    json_path = os.path.join(os.path.dirname(__file__), 'data', 'namaste.json')
    try:
        with open(json_path, 'r', encoding='utf-8') as f:
            return json.load(f)
    except FileNotFoundError:
        print("CRITICAL WARNING: 'data/namaste.json' not found. Returning empty dataset.")
        return []

DATABASE = load_data()

@app.route('/api/v1/health', methods=['GET'])
def health_check():
    return jsonify({
        "status": "active",
        "service": "NAMASTE to ICD-11 Middleware API",
        "records_loaded": len(DATABASE),
        "version": "1.0.0"
    }), 200

@app.route('/api/v1/search', methods=['GET'])
def search_terms():
    query = request.args.get('q', '').strip()
    if not query:
        return jsonify([]), 200

    query_lower = query.lower()

    exact_matches = [
        item for item in DATABASE
        if query_lower in item.get('namaste_term', '').lower() 
        or query_lower in item.get('english_term', '').lower()
        or query_lower in item.get('namaste_code', '').lower()
    ]
    if exact_matches:
        return jsonify(exact_matches), 200

    term_map = {}
    for item in DATABASE:
        term_map[item['namaste_term'].lower()] = item
        term_map[item['english_term'].lower()] = item

    fuzzy_matches = process.extract(query_lower, term_map.keys(), limit=5)
    
    results = []
    seen_codes = set()
    
    for match_term, score in fuzzy_matches:
        if score >= 50:
            item = term_map[match_term]
            if item['namaste_code'] not in seen_codes:
                results.append(item)
                seen_codes.add(item['namaste_code'])

    return jsonify(results), 200

@app.route('/api/v1/fhir/condition', methods=['GET'])
def generate_fhir_condition():
    namaste_code = request.args.get('code', '').strip().upper()
    
    if not namaste_code:
        return jsonify({"error": "Missing required query parameter 'code'"}), 400

    record = next((item for item in DATABASE if item['namaste_code'].upper() == namaste_code), None)
    
    if not record:
        return jsonify({"error": f"NAMASTE code '{namaste_code}' not found"}), 404

    fhir_payload = {
        "resourceType": "Condition",
        "id": f"cond-{record['namaste_code'].lower()}",
        "clinicalStatus": {
            "coding": [
                {
                    "system": "http://terminology.hl7.org/CodeSystem/condition-clinical",
                    "code": "active",
                    "display": "Active"
                }
            ]
        },
        "code": {
            "coding": [
                {
                    "system": "http://namaste.ayush.gov.in/CodeSystem",
                    "code": record["namaste_code"],
                    "display": record["namaste_term"]
                },
                {
                    "system": "http://id.who.int/icd/release/11/mms",
                    "code": record["icd11_biomedical_code"],
                    "display": record["english_term"]
                },
                {
                    "system": "http://id.who.int/icd/release/11/tm2",
                    "code": record["icd11_tm2_code"],
                    "display": record["namaste_term"]
                }
            ],
            "text": f"{record['namaste_term']} ({record['english_term']})"
        }
    }
    return jsonify(fhir_payload), 200

if __name__ == '__main__':
    app.run(debug=True, host='0.0.0.0', port=5001)