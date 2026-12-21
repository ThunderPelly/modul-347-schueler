---
title: "LE 04 – Eigene Images mit Dockerfile: Aufgaben"
parent: LE 04 – Eigene Images mit Dockerfile
nav_order: 2
---

# LE 04 – Eigene Images mit Dockerfile: Aufgaben

## Lernziele

Du kannst:

1. Die Anweisungen eines `Dockerfile` erklären und typische Fehler darin erkennen.
2. Für die Starter-App ein `Dockerfile` schreiben, daraus ein Image bauen und die Anwendung im Container starten.
3. Ein `Dockerfile` so ordnen, dass der Build-Cache wirkt, und mit `.dockerignore` unnötige Dateien aus dem Image fernhalten.
4. Images mit nachvollziehbaren Versions-Tags versehen.

## Voraussetzungen und Material

- Grundkenntnisse aus LE 02 (Images, Container, Port-Mapping, Logs).
- [Wiki zu LE 04](./wiki.md), eine laufende Docker-Umgebung (`docker info`), ein Editor (z. B. Visual Studio Code) und Git.
- Die **Starter-App** aus dem Repository dieser Website. Lade sie einmalig herunter und kopiere sie in einen eigenen Arbeitsordner:

  ```bash
  git clone https://github.com/ThunderPelly/modul-347-schueler.git
  ```

  Kopiere danach den Ordner `modul-347-schueler/starter-app` an einen Ort deiner Wahl und benenne die Kopie `support-app`. In diesem Ordner arbeitest du in LE 04 bis LE 06 weiter.
- **Zeitbedarf:** 45 Minuten für die Aufgaben. Die übrige Zeit der beiden Lektionen umfasst Ankommen, Einführung, Besprechung, eine mögliche Pause und Reserven.

## Aufgabe 1 – Ein Dockerfile lesen und verbessern

> **Zeit:** 10 Minuten · **Arbeitsform:** zu zweit

**Ausgangslage:** Ein Team hat für einen Node.js-Dienst folgendes `Dockerfile` geschrieben. Der Dienst lauscht auf Port 3000.

```dockerfile
FROM node:latest
WORKDIR /app
COPY . .
RUN npm ci --omit=dev
EXPOSE 3000
RUN node server.js
```

**Auftrag:**

1. Beschreibt für jede Zeile in einem kurzen Satz, was sie bewirkt.
2. Findet **drei** Stellen, die problematisch sind, und begründet jeweils, warum.
3. Schreibt eine verbesserte Fassung des `Dockerfile`.

> **Erwartetes Ergebnis:** Eine Erklärung pro Zeile, drei begründete Probleme und eine verbesserte Fassung.

> **Selbstkontrolle:** Habt ihr an den Unterschied zwischen Bauen und Starten gedacht? Würde euer `Dockerfile` bei einer Code-Änderung die Abhängigkeiten erneut installieren? Ist klar, welche Version des Basis-Images verwendet wird?

## Aufgabe 2 – Die Starter-App containerisieren

> **Zeit:** 20 Minuten · **Arbeitsform:** einzeln

**Ausgangslage:** Die Starter-App ist eine kleine Python-Anwendung (Flask). Im `README.md` der App findest du, welche Dateien sie hat, auf welchem Port sie lauscht und wie sie gestartet wird.

**Auftrag:**

1. Lies das `README.md` der Starter-App und notiere: Programmiersprache, Datei mit den Abhängigkeiten, Startbefehl für die Entwicklung und Port.
2. Erstelle im Ordner `support-app` ein `Dockerfile`. Verwende als Basis das offizielle Image `python:3.12-slim` und orientiere dich am Wiki.
3. Baue das Image mit dem Namen `support-app` und dem Tag `1.0`.
4. Starte einen Container namens `support` im Hintergrund und bilde deinen lokalen Port `8080` auf den Port der App ab.
5. Prüfe im Browser `http://localhost:8080` und `http://localhost:8080/health`. Erfasse ein Ticket und kontrolliere die Ausgaben mit `docker logs support`.

> **Erwartetes Ergebnis:** Ein `Dockerfile`, ein Image `support-app:1.0` und eine im Browser erreichbare App. `/health` antwortet mit dem Status `ok`.

> **Selbstkontrolle:** Zeigt `docker images` dein Image mit dem Tag `1.0`? Zeigt `docker ps` den Container mit dem richtigen Port-Mapping? Falls die Seite nicht lädt: Was steht in `docker logs support`, und stimmt der Container-Port mit dem Port der App überein?

## Aufgabe 3 – Cache, .dockerignore und Tags

> **Zeit:** 15 Minuten · **Arbeitsform:** einzeln

**Auftrag:**

1. Prüfe, welche Dateien in deinem Image gelandet sind:

   ```bash
   docker run --rm support-app:1.0 ls -a /app
   ```

   Welche Dateien braucht die App zur Laufzeit nicht?
2. Erstelle eine `.dockerignore`, die mindestens `README.md`, `.env` und `__pycache__/` ausschliesst.
3. Ändere in `app.py` den Standardwert von `APP_TITLE` auf einen eigenen Titel.
4. Baue das Image neu mit dem Tag `1.1`. Beobachte die Ausgabe von `docker build`: Welche Schritte stammen aus dem Cache (`CACHED`), welche werden neu ausgeführt? Erkläre in zwei Sätzen, warum.
5. Prüfe mit `ls -a /app` wie in Schritt 1, ob die ausgeschlossenen Dateien fehlen. Zeige mit `docker images support-app` beide Versionen an.
6. Räume auf: Stoppe und entferne den Container `support`. Die Images `support-app:1.0` und `support-app:1.1` behältst du für LE 05.

> **Erwartetes Ergebnis:** Eine `.dockerignore`, ein Image `support-app:1.1` ohne die ausgeschlossenen Dateien und eine kurze Erklärung zum Build-Cache.

> **Selbstkontrolle:** Wurde die Installation der Abhängigkeiten beim zweiten Build aus dem Cache verwendet? Falls nicht: Prüfe die Reihenfolge der `COPY`-Anweisungen in deinem `Dockerfile`.

## Abgabe

Halte die Lösung von Aufgabe 1, dein `Dockerfile`, deine `.dockerignore`, die Ausgabe von `docker images support-app` und deine Erklärung zum Build-Cache in einem Dokument fest. Reiche es über den von der Lehrperson bezeichneten Abgabekanal ein; die Lehrperson legt den Termin fest.

## Selbsttest

Überprüfe zum Abschluss dein Wissen mit dem [Selbsttest zu LE 04]({{ '/lerneinheiten/LE04-dockerfile/selbsttest/' | relative_url }}). Plane dafür etwa fünf Minuten ein. Der Test ist nicht benotet und kann beliebig oft wiederholt werden.
