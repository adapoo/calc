from flask import Blueprint, jsonify, request
from database import get_db
import bcrypt

auth = Blueprint("auth", __name__)

@auth.route("/api/register", methods=["POST"])
def register():
    data = request.json
    print("Mottatt data:", data)  # debugging
    db = get_db()
    cursor = db.cursor()

    cursor.execute("SELECT * FROM brukere WHERE brukernavn = %s", (data["brukernavn"],))
    if cursor.fetchone():
        db.close()
        return jsonify({"melding": "Brukernavn er tatt", "success": False}), 400

    passord = bcrypt.hashpw(data["passord"].encode(), bcrypt.gensalt())
    cursor.execute("INSERT INTO brukere (brukernavn, passord) VALUES (%s, %s)",
                   (data["brukernavn"], passord))
    db.commit()
    db.close()
    print("Bruker opprettet!")  # debugging
    return jsonify({"melding": "Bruker opprettet!", "success": True})

@auth.route("/api/login", methods=["POST"])
def login():
    data = request.json
    db = get_db()
    cursor = db.cursor()

    cursor.execute("SELECT * FROM brukere WHERE brukernavn = %s", (data["brukernavn"],))
    bruker = cursor.fetchone()
    db.close()

    if bruker and bcrypt.checkpw(data["passord"].encode(), bruker["passord"].encode()):
        return jsonify({"melding": "Logget inn!", "success": True})
    return jsonify({"melding": "Feil brukernavn eller passord", "success": False}), 401