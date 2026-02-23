from flask import Blueprint, jsonify, request
from database import get_db

bruker = Blueprint("bruker", __name__)

@bruker.route("/api/bruker/<brukernavn>", methods=["GET"])
def hent_bruker(brukernavn):
    db = get_db()
    cursor = db.cursor()
    cursor.execute("SELECT id, brukernavn FROM brukere WHERE brukernavn = %s", (brukernavn,))
    data = cursor.fetchone()
    db.close()

    if data:
        return jsonify({"id": data[0], "brukernavn": data[1]})
    return jsonify({"melding": "Bruker ikke funnet"}), 404