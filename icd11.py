import os
import requests
from dotenv import load_dotenv

load_dotenv()

CLIENT_ID = os.getenv("ICD11_CLIENT_ID")
CLIENT_SECRET = os.getenv("ICD11_CLIENT_SECRET")
TOKEN_URL = "https://icdaccessmanagement.who.int/connect/token"

def get_icd11_token():
    if not CLIENT_ID or not CLIENT_SECRET:
        return None

    data = {
        "grant_type": "client_credentials",
        "scope": "icdapi_access"
    }

    try:
        response = requests.post(TOKEN_URL, data=data, auth=(CLIENT_ID, CLIENT_SECRET), timeout=5)
        response.raise_for_status()
        return response.json().get("access_token")
    except Exception as e:
        print(f"WHO Token Error: {e}")
        return None

def search_icd11(term):
    token = get_icd11_token()
    if not token:
        return None

    url = "https://id.who.int/icd/release/11/2025-01/mms/autocode"
    headers = {
        "Authorization": f"Bearer {token}",
        "API-Version": "v2",
        "Accept": "application/json",
        "Accept-Language": "en"
    }
    params = {
        "searchText": term,
        "matchThreshold": 0.5
    }

    try:
        response = requests.get(url, headers=headers, params=params, timeout=5)
        response.raise_for_status()
        return response.json()
    except Exception as e:
        print(f"WHO API Search Error: {e}")
        return None

def normalize_icd11(data):
    if not data:
        return None

    return {
        "system": "ICD-11",
        "code": data.get("theCode"),
        "term": data.get("matchingText"),
        "score": data.get("matchScore", 0)
    }