from deep_translator import GoogleTranslator
from langdetect import detect

def translate_text(text: str, source: str = "auto", target: str = "kn") -> str:
    translator = GoogleTranslator(source=source, target=target)
    return translator.translate(text)

def detect_language(text: str) -> str:
    lang = detect(text)
    return lang
