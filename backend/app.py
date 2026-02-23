from flask import Flask, jsonify, request
from flask_cors import CORS
from dotenv import load_dotenv
from routes.auth import auth
from routes.bruker import bruker
import os

load_dotenv()
app = Flask(__name__)
CORS(app)

API_KEY = os.getenv("API_KEY")

@app.after_request
def after_request(response):
    response.headers.add('Access-Control-Allow-Origin', '*')
    response.headers.add('Access-Control-Allow-Headers', 'Content-Type, X-API-Key')
    response.headers.add('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS')
    return response

@app.before_request
def sjekk_api_nokkel():
    if request.method == "OPTIONS":
        return
    if request.headers.get("X-API-Key") != API_KEY:
        return jsonify({"melding": "Ikke autorisert"}), 401

app.register_blueprint(auth)
app.register_blueprint(bruker)

if __name__ == "__main__":
    app.run(debug=True, port=5000)