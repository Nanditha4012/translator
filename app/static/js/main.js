const inputText   = document.getElementById("input-text");
const outputText  = document.getElementById("output-text");
const translateBtn= document.getElementById("translate-btn");
const btnText     = document.getElementById("btn-text");
const spinner     = document.getElementById("spinner");
const clearBtn    = document.getElementById("clear-btn");
const copyBtn     = document.getElementById("copy-btn");
const charCount   = document.getElementById("char-count");
const detectedLang= document.getElementById("detected-lang");
const swapBtn     = document.getElementById("swap-btn");
const sourceLabel = document.getElementById("source-label");
const targetLabel = document.getElementById("target-label");
const toast       = document.getElementById("toast");

let sourceLang = "en";
let targetLang = "kn";
let lastTranslation = "";

// ── Language config ─────────────────────────────────────
const LANG_NAMES = { en: "English", kn: "ಕನ್ನಡ" };

// ── Character counter ────────────────────────────────────
inputText.addEventListener("input", () => {
  const len = inputText.value.length;
  charCount.textContent = `${len} / 5000`;
});

// ── Clear button ─────────────────────────────────────────
clearBtn.addEventListener("click", () => {
  inputText.value = "";
  charCount.textContent = "0 / 5000";
  outputText.innerHTML = '<span class="placeholder-text">Translation will appear here...</span>';
  detectedLang.textContent = "";
  lastTranslation = "";
  inputText.focus();
});

// ── Swap languages ───────────────────────────────────────
swapBtn.addEventListener("click", () => {
  [sourceLang, targetLang] = [targetLang, sourceLang];
  sourceLabel.textContent = LANG_NAMES[sourceLang];
  targetLabel.textContent = LANG_NAMES[targetLang];

  // swap the text too
  const prev = lastTranslation;
  if (prev) {
    inputText.value = prev;
    charCount.textContent = `${prev.length} / 5000`;
    outputText.innerHTML = '<span class="placeholder-text">Translation will appear here...</span>';
    lastTranslation = "";
    detectedLang.textContent = "";
  }
});

// ── Translate ────────────────────────────────────────────
async function doTranslate() {
  const text = inputText.value.trim();
  if (!text) {
    inputText.focus();
    return;
  }

  // Loading state
  translateBtn.disabled = true;
  btnText.textContent = "Translating...";
  spinner.style.display = "block";
  outputText.innerHTML = '<span class="placeholder-text">Translating...</span>';
  detectedLang.textContent = "";

  try {
    const res = await fetch("/api/translate", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ text, source: sourceLang, target: targetLang })
    });

    const data = await res.json();

    if (data.error) {
      outputText.innerHTML = `<span style="color:#f87171;">⚠ ${data.error}</span>`;
    } else {
      lastTranslation = data.translated_text;
      outputText.textContent = data.translated_text;

      // Show detected language hint
      detectedLang.textContent = `Detected: ${LANG_NAMES[sourceLang] || sourceLang}`;
    }
  } catch (err) {
    outputText.innerHTML = `<span style="color:#f87171;">⚠ Network error. Please try again.</span>`;
  } finally {
    translateBtn.disabled = false;
    btnText.textContent = "Translate";
    spinner.style.display = "none";
  }
}

translateBtn.addEventListener("click", doTranslate);

// ── Ctrl+Enter shortcut ──────────────────────────────────
inputText.addEventListener("keydown", (e) => {
  if ((e.ctrlKey || e.metaKey) && e.key === "Enter") {
    doTranslate();
  }
});

// ── Copy button ──────────────────────────────────────────
copyBtn.addEventListener("click", () => {
  if (!lastTranslation) return;
  navigator.clipboard.writeText(lastTranslation).then(() => {
    showToast();
  });
});

function showToast() {
  toast.classList.add("show");
  setTimeout(() => toast.classList.remove("show"), 2200);
}
