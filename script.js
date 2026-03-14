const input = document.getElementById("inputText");
const output = document.getElementById("outputText");

const translateBtn = document.getElementById("translateBtn");
const counter = document.getElementById("counter");
const message = document.getElementById("message");

const fromLang = document.getElementById("fromLang");
const toLang = document.getElementById("toLang");

const swapBtn = document.getElementById("swapBtn");
const clearBtn = document.getElementById("clearBtn");
const copyBtn = document.getElementById("copyBtn");

const speakInput = document.getElementById("speakInput");
const speakOutput = document.getElementById("speakOutput");

/* Counter */

input.addEventListener("input", () => {
  counter.textContent = input.value.length + " / 5000";
});

/* Clear */

clearBtn.onclick = () => {
  input.value = "";
  output.value = "";
  counter.textContent = "0 / 5000";
};

/* Translate */

translateBtn.onclick = async () => {
  let text = input.value.trim();

  if (text === "") {
    message.textContent = "Matn kiriting";
    return;
  }

  message.textContent = "Tarjima qilinmoqda...";

  let url = `https://api.mymemory.translated.net/get?q=${text}&langpair=${fromLang.value}|${toLang.value}`;

  let res = await fetch(url);
  let data = await res.json();

  output.value = data.responseData.translatedText;

  message.textContent = "";
};

/* Swap */

swapBtn.onclick = () => {
  let tempLang = fromLang.value;
  fromLang.value = toLang.value;
  toLang.value = tempLang;

  let tempText = input.value;
  input.value = output.value;
  output.value = tempText;
};

/* Copy */

copyBtn.onclick = () => {
  navigator.clipboard.writeText(output.value);
};

/* Speak */

function speak(text, lang) {
  let speech = new SpeechSynthesisUtterance(text);
  speech.lang = lang;

  speechSynthesis.speak(speech);
}

speakInput.onclick = () => {
  speak(input.value, fromLang.value);
};

speakOutput.onclick = () => {
  speak(output.value, toLang.value);
};

/* Ctrl + Enter */

document.addEventListener("keydown", (e) => {
  if (e.ctrlKey && e.key === "Enter") {
    translateBtn.click();
  }
});
