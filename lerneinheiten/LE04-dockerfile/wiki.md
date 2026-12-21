---
title: "LE 04 – Eigene Images mit Dockerfile: Wiki"
parent: LE 04 – Eigene Images mit Dockerfile
nav_order: 1
themen:
  - dockerfile
  - images-registry
  - containerbetrieb
---

# LE 04 – Eigene Images mit Dockerfile: Wiki

## Lernziele

- Den Aufbau eines `Dockerfile` und die Aufgabe der wichtigsten Anweisungen erklären.
- Aus einer Anwendung ein eigenes Image bauen und daraus einen Container starten.
- Erklären, wie Image-Schichten und der Build-Cache funktionieren, und ein `Dockerfile` so ordnen, dass Builds schnell bleiben.
- Mit `.dockerignore` und nachvollziehbaren Tags ein sauberes Image erstellen.

> **Merke:** Ein `Dockerfile` ist das Rezept, `docker build` kocht daraus das Image, und `docker run` serviert einen Container.

## Grundlagen

### Was ist ein Dockerfile?

In LE 02 hast du fertige Images aus einer Registry verwendet. Für eine eigene Anwendung erstellst du das Image selbst. Die Bauanleitung dafür ist das **Dockerfile**: eine Textdatei ohne Endung, die Schritt für Schritt beschreibt, wie das Image entsteht. Weil die Anleitung im Repository liegt, kann jede Person dasselbe Image wieder bauen. Man spricht von einem **reproduzierbaren** Build.

![Ein Dockerfile wird mit docker build zu einem Image aus Schichten, aus dem docker run einen laufenden Container startet.](./bilder/dockerfile-build-run.svg)

### Die wichtigsten Anweisungen

| Anweisung | Aufgabe | Beispiel |
|---|---|---|
| `FROM` | Legt das Basis-Image fest, auf dem alles aufbaut. Steht immer am Anfang. | `FROM node:22-alpine` |
| `WORKDIR` | Setzt das Arbeitsverzeichnis im Image. Folgende Befehle beziehen sich darauf. | `WORKDIR /app` |
| `COPY` | Kopiert Dateien vom eigenen Rechner (Build-Kontext) ins Image. | `COPY package.json .` |
| `RUN` | Führt beim **Bauen** einen Befehl aus, z. B. um Pakete zu installieren. | `RUN npm ci` |
| `EXPOSE` | Dokumentiert, auf welchem Port die Anwendung lauscht. Öffnet den Port nicht. | `EXPOSE 3000` |
| `CMD` | Legt den Befehl fest, der beim **Starten** eines Containers ausgeführt wird. | `CMD ["node", "server.js"]` |

Der Unterschied zwischen `RUN` und `CMD` ist wichtig: `RUN` wird einmal beim Bauen ausgeführt und das Ergebnis landet im Image. `CMD` wird bei jedem Containerstart ausgeführt.

> **Hinweis:** `EXPOSE` ersetzt das Port-Mapping nicht. Damit du die Anwendung im Browser erreichst, brauchst du beim Start weiterhin `-p Host-Port:Container-Port`.

### Bauen und starten

```bash
docker build -t mein-dienst:1.0 .
docker run -d --name mein-dienst -p 8080:3000 mein-dienst:1.0
```

- `-t name:tag` gibt dem Image einen Namen und einen Tag.
- Der Punkt `.` am Ende ist der **Build-Kontext**: das Verzeichnis, dessen Dateien `COPY` verwenden kann. Normalerweise ist das der Ordner mit dem `Dockerfile`.

### Schichten und Build-Cache

Jede Anweisung im `Dockerfile` erzeugt eine **Schicht** (Layer). Beim nächsten Build verwendet Docker eine Schicht aus dem **Cache** wieder, solange sich die Anweisung und die dafür kopierten Dateien nicht geändert haben. Sobald sich eine Schicht ändert, werden **alle folgenden Schichten neu gebaut**.

Daraus folgt eine einfache Regel: **Was sich selten ändert, gehört nach oben.** Abhängigkeiten ändern sich selten, der eigene Code oft. Deshalb kopiert man zuerst nur die Datei mit den Abhängigkeiten, installiert sie und kopiert erst danach den restlichen Code. Ändert sich nur der Code, bleibt die teure Installation im Cache.

![Vergleich zweier Reihenfolgen: Wird der Code vor der Installation kopiert, muss nach jeder Code-Änderung alles neu installiert werden. Werden zuerst nur die Abhängigkeiten installiert, kommen diese Schichten aus dem Cache.](./bilder/schichten-cache.svg)

Mit `docker history <image>` siehst du die Schichten eines Images und ihre Grösse.

### .dockerignore

Die Datei `.dockerignore` liegt neben dem `Dockerfile` und listet Dateien und Ordner auf, die **nicht** in den Build-Kontext gelangen sollen. Typische Einträge:

- Dateien mit Zugangsdaten wie `.env`: Sie dürfen nie in einem Image landen.
- Lokale Zwischendateien und Abhängigkeitsordner wie `node_modules/`, `__pycache__/` oder `.venv/`
- Dokumentation und Dateien, die zur Laufzeit nicht gebraucht werden, z. B. `README.md`

Das Image wird dadurch kleiner, der Build schneller und es gelangen keine geheimen Daten hinein.

### Tags sinnvoll wählen

Ein Tag beschreibt eine bestimmte Version deines Images. Bewährt haben sich Versionsnummern wie `1.0`, `1.1` oder `2.0`. Für jeden Stand, den du weitergibst, vergibst du einen neuen Tag, statt einen bestehenden zu überschreiben. So ist jederzeit klar, welche Version läuft, und du kannst zu einer früheren Version zurückkehren. Ein Image kann mehrere Tags gleichzeitig tragen, z. B. mit `docker tag mein-dienst:1.1 mein-dienst:latest`.

### Basis-Image wählen

Für viele Sprachen gibt es offizielle Images in verschiedenen Varianten. Varianten wie `-slim` oder `-alpine` sind deutlich kleiner als das Standard-Image, weil sie weniger Programme enthalten. Kleinere Images laden schneller und bieten weniger Angriffsfläche. Wähle immer eine konkrete Version (z. B. `node:22-alpine`) statt `latest`.

## Beispiel

Ein Team containerisiert einen kleinen Node.js-Dienst. Die Abhängigkeiten stehen in `package.json`, der Code in `server.js`, der Dienst lauscht auf Port 3000:

```dockerfile
FROM node:22-alpine
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci --omit=dev
COPY . .
EXPOSE 3000
CMD ["node", "server.js"]
```

Die zugehörige `.dockerignore` enthält `node_modules/`, `.env` und `README.md`. Ändert das Team nur `server.js`, verwendet der nächste Build die Schichten bis und mit `RUN npm ci` aus dem Cache und ist nach wenigen Sekunden fertig.

## Weiterführende Quellen

- [Docker Docs: Dockerfile reference](https://docs.docker.com/reference/dockerfile/)
- [Docker Docs: Building best practices](https://docs.docker.com/build/building/best-practices/)
- [Docker Docs: Build cache](https://docs.docker.com/build/cache/)
