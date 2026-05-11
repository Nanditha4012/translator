from flask import Blueprint, request, jsonify
from app.services.translator import translate_text, detect_language

api_bp = Blueprint("api", __name__)

@api_bp.route("/translate", methods=["POST"])
def translate():
    data = request.get_json()
    text = data.get("text", "").strip()
    source = data.get("source", "auto")
    target = data.get("target", "kn")

    if not text:
        return jsonify({"error": "No text provided"}), 400

    try:
        result = translate_text(text, source, target)
        return jsonify({"translated_text": result, "source": source, "target": target})
    except Exception as e:
        return jsonify({"error": str(e)}), 500

@api_bp.route("/detect", methods=["POST"])
def detect():
    data = request.get_json()
    text = data.get("text", "").strip()

    if not text:
        return jsonify({"error": "No text provided"}), 400

    try:
        lang = detect_language(text)
        return jsonify({"language": lang})
    except Exception as e:
        return jsonify({"error": str(e)}), 500
