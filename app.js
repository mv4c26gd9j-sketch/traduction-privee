
const tabs = [...document.querySelectorAll(".tab")];
const title = document.querySelector("#mode-title");
const help = document.querySelector("#mode-help");
const source = document.querySelector("#source");
const target = document.querySelector("#target");
const input = document.querySelector("#source-text");
const result = document.querySelector("#result-text");
const translateButton = document.querySelector("#translate");
const listenButton = document.querySelector("#listen");

tabs.forEach(tab => {
  tab.addEventListener("click", () => {
    tabs.forEach(t => t.classList.toggle("active", t === tab));

    if (tab.dataset.mode === "conversation") {
      title.textContent = "Conversation à deux";
      help.textContent = "Écris ton message puis lance la traduction.";
    } else {
      title.textContent = "Traduction avec bouton";
      help.textContent = "Tu déclencheras la traduction uniquement quand tu le souhaites.";
    }
  });
});

document.querySelector("#swap").addEventListener("click", () => {
  const old = source.value;
  source.value = target.value;
  target.value = old;
});

translateButton.addEventListener("click", async () => {
  const text = input.value.trim();

  if (!text) {
    result.textContent = "Écris d'abord un texte à traduire.";
    return;
  }

  if (new Blob([text]).size > 500) {
    result.textContent = "Texte trop long. Réduis-le pour cette traduction.";
    return;
  }

  translateButton.disabled = true;
  translateButton.textContent = "Traduction en cours...";
  listenButton.disabled = true;

  try {
    const pair = `${source.value}|${target.value}`;
    const url = "https://api.mymemory.translated.net/get?q="
      + encodeURIComponent(text)
      + "&langpair="
      + encodeURIComponent(pair);

    const response = await fetch(url);

    if (!response.ok) {
      throw new Error("Erreur de connexion");
    }

    const data = await response.json();

    if (data.responseStatus !== 200) {
      throw new Error(data.responseDetails || "Traduction indisponible");
    }

    const translated = data.responseData.translatedText;

    if (!translated) {
      throw new Error("Aucune traduction reçue");
    }

    result.textContent = translated;
    listenButton.disabled = false;

  } catch (error) {
    result.textContent = "Impossible de traduire pour le moment. Vérifie ta connexion et réessaie.";
  } finally {
    translateButton.disabled = false;
    translateButton.innerHTML = "<span>🌐</span><strong>Traduire</strong>";
  }
});

listenButton.addEventListener("click", () => {
  const text = result.textContent;

  if (!text || text === "La traduction apparaîtra ici.") return;

  window.speechSynthesis.cancel();

  const speech = new SpeechSynthesisUtterance(text);
  speech.lang = target.value === "pt-PT" ? "pt-PT" : target.value;
  speech.rate = 0.9;

  window.speechSynthesis.speak(speech);
});

if ("serviceWorker" in navigator && location.protocol.startsWith("http")) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./sw.js").catch(() => {});
  });
}
