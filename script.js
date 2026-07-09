const inputText = document.getElementById("input-text");
const outputText = document.getElementById("output-text");
const translateBtn = document.getElementById("translate-btn");
const charCount = document.getElementById("char-count");
const status = document.getElementById("status");

inputText.addEventListener("input", () => {
  charCount.textContent = inputText.value.length;
});

translateBtn.addEventListener("click", async () => {
  const text = inputText.value.trim();
  status.textContent = "";
  outputText.value = "";

  if (!text) {
    status.textContent = "Please enter some Thai text.";
    return;
  }

  translateBtn.disabled = true;
  translateBtn.textContent = "Translating...";

  try {
    const url = `https://api.mymemory.translated.net/get?q=${encodeURIComponent(text)}&langpair=th|es`;
    const response = await fetch(url);
    if (!response.ok) throw new Error("Translation request failed.");

    const data = await response.json();
    const translated = data?.responseData?.translatedText;

    if (!translated) throw new Error("No translation returned.");

    outputText.value = translated;
  } catch (err) {
    status.textContent = "Error: " + err.message;
  } finally {
    translateBtn.disabled = false;
    translateBtn.textContent = "Translate";
  }
});

inputText.addEventListener("keydown", (e) => {
  if (e.key === "Enter" && (e.metaKey || e.ctrlKey)) {
    translateBtn.click();
  }
});
