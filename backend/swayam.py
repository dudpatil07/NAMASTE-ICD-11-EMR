import os
from flask import Flask, request, jsonify, send_from_directory
from flask_cors import CORS
from main import integrate

app = Flask(__name__, static_folder="frontend")
CORS(app)

@app.route("/", methods=["GET"])
def home():
    if os.path.exists(os.path.join("frontend", "index.html")):
        return send_from_directory("frontend", "index.html")
    return jsonify({"error": "index.html not found inside frontend folder"}), 404

@app.route("/<path:filename>", methods=["GET"])
def serve_frontend_files(filename):
    file_path = os.path.join("frontend", filename)
    if os.path.exists(file_path):
        return send_from_directory("frontend", filename)
    return jsonify({"error": f"File '{filename}' not found"}), 404

@app.route("/api/map", methods=["GET"])
@app.route("/search", methods=["GET"])
def search():
    term = request.args.get("query") or request.args.get("term") or request.args.get("q", "").strip()

    if not term:
        return jsonify({"error": "Query parameter 'query' or 'term' is required"}), 400

    result = integrate(term)

    if not result or result.get("status") == "not_found":
        return jsonify({"error": "No concept found"}), 404

    namaste = result.get("namaste") or {}
    icd11 = result.get("icd11") or {}

    return jsonify({
        "namasteCode": namaste.get("code") or "N/A",
        "namasteTerm": namaste.get("term") or "N/A",
        "icdCode": icd11.get("code") or namaste.get("icd11_biomedical_code") or "N/A",
        "icdTerm": icd11.get("term") or namaste.get("english_term") or "N/A",
        "full_result": result
    }), 200

if __name__ == "__main__":
    app.run(debug=True, host="0.0.0.0", port=5000)