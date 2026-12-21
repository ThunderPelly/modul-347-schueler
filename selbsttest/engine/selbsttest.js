"use strict";

(async function () {
  const bereich = document.getElementById("selbsttest");
  const status = document.getElementById("status");

  function fehler(meldung) {
    status.className = "fehler";
    status.textContent = meldung;
  }

  function istText(wert) {
    return typeof wert === "string" && wert.trim().length > 0;
  }

  function normalisiereAntwort(text) {
    return text.normalize("NFKC").trim().replace(/\s+/g, " ").toLocaleLowerCase("de-CH");
  }

  function dekodiereLoesung(frage) {
    try {
      const binaer = atob(frage.loesungBase64);
      const bytes = Uint8Array.from(binaer, (zeichen) => zeichen.charCodeAt(0));
      return JSON.parse(new TextDecoder("utf-8", { fatal: true }).decode(bytes));
    } catch {
      throw new Error(`Frage ${frage.id}: Die Lösung ist ungültig kodiert.`);
    }
  }

  function mischen(liste) {
    const kopie = [...liste];
    for (let i = kopie.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [kopie[i], kopie[j]] = [kopie[j], kopie[i]];
    }
    return kopie;
  }

  function validiere(daten) {
    if (!daten || !istText(daten.titel) || !Array.isArray(daten.fragen) || daten.fragen.length === 0) {
      throw new Error("Der Fragensatz benötigt einen Titel und mindestens eine Frage.");
    }

    const frageIds = new Set();
    return daten.fragen.map((frage) => {
      if (!frage || !istText(frage.id) || frageIds.has(frage.id) ||
          !istText(frage.text) || !istText(frage.erklaerung) ||
          !["single", "multiple", "text"].includes(frage.typ)) {
        throw new Error("Eine Frage ist unvollständig oder hat eine doppelte ID.");
      }
      frageIds.add(frage.id);

      const richtigeAntworten = dekodiereLoesung(frage);
      if (frage.typ === "text") {
        if (frage.optionen !== undefined || !Array.isArray(richtigeAntworten) ||
            richtigeAntworten.length === 0 || richtigeAntworten.some((antwort) => !istText(antwort))) {
          throw new Error(`Frage ${frage.id}: Es werden gültige Musterantworten benötigt.`);
        }
        const normalisierteAntworten = richtigeAntworten.map(normalisiereAntwort);
        if (new Set(normalisierteAntworten).size !== normalisierteAntworten.length) {
          throw new Error(`Frage ${frage.id}: Musterantworten dürfen nicht doppelt sein.`);
        }
        if (frage.tipp !== undefined && !istText(frage.tipp)) {
          throw new Error(`Frage ${frage.id}: Der Tipp muss ein nicht leerer Text sein.`);
        }
        return { ...frage, richtigeAntworten: normalisierteAntworten };
      }

      if (!Array.isArray(frage.optionen) || frage.optionen.length < 2) {
        throw new Error(`Frage ${frage.id}: Es werden mindestens zwei Antwortoptionen benötigt.`);
      }
      const optionIds = new Set();
      for (const option of frage.optionen) {
        if (!option || !istText(option.id) || optionIds.has(option.id) || !istText(option.text)) {
          throw new Error(`Frage ${frage.id}: Eine Antwortoption ist ungültig oder doppelt.`);
        }
        optionIds.add(option.id);
      }

      if (!Array.isArray(richtigeAntworten) || richtigeAntworten.length === 0 ||
          (frage.typ === "single" && richtigeAntworten.length !== 1) ||
          new Set(richtigeAntworten).size !== richtigeAntworten.length ||
          richtigeAntworten.some((id) => !optionIds.has(id))) {
        throw new Error(`Frage ${frage.id}: Die Lösung passt nicht zu den Antwortoptionen.`);
      }
      if (frage.tipp !== undefined && !istText(frage.tipp)) {
        throw new Error(`Frage ${frage.id}: Der Tipp muss ein nicht leerer Text sein.`);
      }
      return { ...frage, richtigeOptionen: richtigeAntworten };
    });
  }

  let daten;
  let fragen;
  try {
    const antwort = await fetch(bereich.dataset.fragen);
    if (!antwort.ok) {
      throw new Error(`Fragensatz konnte nicht geladen werden (HTTP ${antwort.status}).`);
    }
    daten = await antwort.json();
    fragen = validiere(daten);
  } catch (ursache) {
    const hinweis = location.protocol === "file:"
      ? " Öffne den Selbsttest über GitHub Pages oder einen lokalen Webserver."
      : "";
    fehler(`Der Selbsttest konnte nicht geladen werden: ${ursache.message}.${hinweis}`);
    return;
  }

  document.getElementById("titel").textContent = daten.titel;
  document.title = daten.titel;
  const formular = document.createElement("form");
  const rueckmeldungen = [];
  const ergebnis = document.createElement("div");
  ergebnis.className = "ergebnis";
  ergebnis.setAttribute("role", "status");
  ergebnis.hidden = true;

  fragen.forEach((frage, index) => {
    const gruppe = document.createElement("fieldset");
    const legende = document.createElement("legend");
    legende.textContent = `${index + 1}. ${frage.text}`;
    gruppe.append(legende);

    const hinweis = document.createElement("p");
    hinweis.textContent = frage.typ === "multiple" ? "Mehrere Antworten sind möglich."
      : frage.typ === "text" ? "Ergänze die Lücke."
      : "Wähle eine Antwort.";
    gruppe.append(hinweis);

    if (frage.typ === "text") {
      const beschriftung = document.createElement("label");
      beschriftung.className = "textantwort";
      const titel = document.createElement("span");
      titel.textContent = "Deine Antwort";
      const eingabe = document.createElement("input");
      eingabe.name = `frage-${index}`;
      eingabe.type = "text";
      eingabe.autocomplete = "off";
      beschriftung.append(titel, eingabe);
      gruppe.append(beschriftung);
    } else {
      mischen(frage.optionen).forEach((option) => {
        const beschriftung = document.createElement("label");
        beschriftung.className = "option";
        const eingabe = document.createElement("input");
        eingabe.type = frage.typ === "single" ? "radio" : "checkbox";
        eingabe.name = `frage-${index}`;
        eingabe.value = option.id;
        const text = document.createElement("span");
        text.textContent = option.text;
        beschriftung.append(eingabe, text);
        gruppe.append(beschriftung);
      });
    }

    if (frage.tipp) {
      const details = document.createElement("details");
      const titel = document.createElement("summary");
      titel.textContent = "Tipp anzeigen";
      const text = document.createElement("p");
      text.textContent = frage.tipp;
      details.append(titel, text);
      gruppe.append(details);
    }

    const feedback = document.createElement("div");
    feedback.hidden = true;
    gruppe.append(feedback);
    rueckmeldungen.push({ gruppe, feedback, frage });
    formular.append(gruppe);
  });

  const aktionen = document.createElement("div");
  aktionen.className = "aktionen";
  const pruefen = document.createElement("button");
  pruefen.type = "submit";
  pruefen.textContent = "Antworten prüfen";
  const zuruecksetzen = document.createElement("button");
  zuruecksetzen.type = "reset";
  zuruecksetzen.textContent = "Zurücksetzen";
  aktionen.append(pruefen, zuruecksetzen);
  formular.append(aktionen, ergebnis);
  bereich.append(formular);
  status.textContent = "";

  formular.addEventListener("submit", (ereignis) => {
    ereignis.preventDefault();
    const zaehler = { richtig: 0, falsch: 0, offen: 0 };

    rueckmeldungen.forEach(({ gruppe, feedback, frage }) => {
      let zustand;
      if (frage.typ === "text") {
        const antwort = normalisiereAntwort(gruppe.querySelector('input[type="text"]').value);
        zustand = antwort.length === 0 ? "offen"
          : frage.richtigeAntworten.includes(antwort) ? "richtig" : "falsch";
      } else {
        const ausgewaehlt = Array.from(gruppe.querySelectorAll("input:checked"), (eingabe) => eingabe.value);
        zustand = ausgewaehlt.length === 0 ? "offen"
          : ausgewaehlt.length === frage.richtigeOptionen.length &&
            ausgewaehlt.every((id) => frage.richtigeOptionen.includes(id)) ? "richtig" : "falsch";
      }
      zaehler[zustand]++;
      feedback.className = `feedback ${zustand}`;
      feedback.hidden = false;
      feedback.replaceChildren();
      const titel = document.createElement("strong");
      titel.textContent = { richtig: "Richtig", falsch: "Noch nicht richtig", offen: "Noch offen" }[zustand];
      feedback.append(titel);
      if (zustand !== "offen") {
        const erklaerung = document.createElement("p");
        erklaerung.textContent = frage.erklaerung;
        feedback.append(erklaerung);
      }
    });

    ergebnis.hidden = false;
    ergebnis.textContent = `Ergebnis: ${zaehler.richtig} richtig, ${zaehler.falsch} noch nicht richtig, ${zaehler.offen} offen. Du kannst deine Antworten ändern und erneut prüfen.`;
  });

  function auswertungVerbergen() {
    ergebnis.hidden = true;
    rueckmeldungen.forEach(({ feedback }) => {
      feedback.hidden = true;
      feedback.replaceChildren();
    });
  }

  formular.addEventListener("change", (ereignis) => {
    ergebnis.hidden = true;
    const betroffeneGruppe = ereignis.target.closest("fieldset");
    const eintrag = rueckmeldungen.find(({ gruppe }) => gruppe === betroffeneGruppe);
    if (eintrag) {
      eintrag.feedback.hidden = true;
      eintrag.feedback.replaceChildren();
    }
  });

  formular.addEventListener("reset", () => {
    auswertungVerbergen();
    formular.querySelectorAll("details").forEach((details) => { details.open = false; });
  });
}());
