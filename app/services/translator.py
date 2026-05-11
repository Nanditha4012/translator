from deep_translator import GoogleTranslator
from langdetect import detect

def translate_text(text: str, source: str = "auto", target: str = "kn") -> str:
    """Translate text between English and Kannada."""
    translator = GoogleTranslator(source=source, target=target)
    return translator.translate(text)

def detect_language(text: str) -> str:
    """Detect language of the given text."""
    lang = detect(text)
    return lang
