
from flask import Flask, request, jsonify
from flask_cors import CORS
from matching import find_matches

app = Flask(__name__)
CORS(app)


@app.route("/")
def home():
    return jsonify({
        "message": "SAKSHAM Backend is running!",
        "status": "success"
    })


@app.route("/match", methods=["POST"])
def match_cases():
    data = request.get_json()

    if not data:
        return jsonify({"error": "No data received"}), 400

    results = find_matches(data)

    return jsonify({
        "status": "success",
        "matches": results
    })


if __name__ == "__main__":
    app.run(debug=True, port=5000)
