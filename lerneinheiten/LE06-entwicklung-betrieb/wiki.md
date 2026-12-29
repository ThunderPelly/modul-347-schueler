---
title: "LE 06 – Entwicklung und Betrieb: Wiki"
parent: LE 06 – Entwicklung und Betrieb
nav_order: 1
themen:
  - konfiguration
  - entwicklung-betrieb
  - dockerfile
---

# LE 06 – Entwicklung und Betrieb: Wiki

## Lernziele

- Einen Container über Umgebungsvariablen und eine `.env`-Datei konfigurieren, ohne das Image neu zu bauen.
- Erklären, warum Zugangsdaten nicht in ein `Dockerfile` oder Image gehören.
- Mit einem Bind Mount entwickeln: Codeänderungen sofort im Container sehen.
- Die Unterschiede zwischen einem Container für die Entwicklung und einem für den Betrieb erklären und ein Image für den Betrieb erstellen.

> **Merke:** Ein Image, viele Umgebungen. Das Image enthält den Code, die Umgebung liefert die Konfiguration.

## Grundlagen

### Konfiguration von aussen

Dieselbe Anwendung läuft in der Entwicklung, im Test und im Betrieb, jeweils mit anderen Einstellungen: andere Datenbank, anderer Titel, andere Protokollierung. Würde man diese Einstellungen ins Image einbauen, bräuchte jede Umgebung ein eigenes Image. Stattdessen liest die Anwendung ihre Konfiguration beim Start aus **Umgebungsvariablen**. So kann dasselbe getestete Image überall eingesetzt werden.

![Ein einziges Image wird in Entwicklung, Test und Betrieb mit jeweils anderen Umgebungsvariablen gestartet.](./bilder/ein-image-viele-umgebungen.svg)

| Woher kommt der Wert? | Beispiel | Einsatz |
|---|---|---|
| `ENV` im `Dockerfile` | `ENV LOG_LEVEL=info` | Sinnvolle Standardwerte, die für alle gelten |
| `-e` beim Start | `docker run -e LOG_LEVEL=debug …` | Einzelne Werte beim Start setzen |
| `--env-file` beim Start | `docker run --env-file .env …` | Viele Werte aus einer Datei setzen |

Werte, die beim Start mit `-e` oder `--env-file` gesetzt werden, überschreiben die Standardwerte aus dem `Dockerfile`. Mit `docker exec <name> env` siehst du, welche Variablen im Container gesetzt sind.

Eine `.env`-Datei enthält eine Variable pro Zeile im Format `NAME=Wert`. Damit alle wissen, welche Variablen es gibt, legt man eine `.env.example` mit unkritischen Beispielwerten ins Repository.

### Geheimnisse gehören nicht ins Image

Passwörter, Tokens und Schlüssel sind **Geheimnisse**. Sie dürfen weder im `Dockerfile` (`ENV PASSWORT=…`) noch in einer Datei im Image stehen:

- Wer das Image bezieht, kann sie mit `docker inspect` oder `docker history` auslesen.
- Images werden in Registries gespeichert und weitergegeben. Ein Geheimnis im Image ist damit nicht mehr kontrollierbar.

Geheimnisse werden deshalb erst beim Start übergeben, z. B. mit `--env-file`. Die echte `.env` steht in `.gitignore` und `.dockerignore`. Im Betrieb übernehmen spezialisierte Werkzeuge diese Aufgabe, z. B. ein Secrets-Manager des Cloud-Anbieters.

### Entwickeln mit Bind Mount

Bei jeder Codeänderung das Image neu zu bauen, ist in der Entwicklung mühsam. Ein **Bind Mount** blendet einen Ordner deines Rechners in den Container ein. Der Container sieht deine Dateien direkt: Änderungen im Editor sind sofort im Container vorhanden.

```bash
docker run -v <Ordner auf dem Host>:<Ordner im Container> …
```

Den aktuellen Ordner gibst du je nach Terminal unterschiedlich an:

| Terminal | Schreibweise |
|---|---|
| PowerShell | `-v "${PWD}:/app"` |
| Bash, Git Bash, WSL, macOS | `-v "$(pwd):/app"` |

Unterstützt die Anwendung ein automatisches Neuladen, wie viele Entwicklungsserver, startet sie sich nach einer Änderung selbst neu. Später in diesem Modul lernst du **Volumes** kennen, mit denen Daten dauerhaft gespeichert werden. Bind Mounts sind vor allem ein Werkzeug für die Entwicklung.

### Entwicklung und Betrieb im Vergleich

| | Entwicklung | Betrieb |
|---|---|---|
| **Code** | Per Bind Mount vom eigenen Rechner | Im Image enthalten (`COPY`), unveränderlich |
| **Server** | Entwicklungsserver mit automatischem Neuladen und Fehlerseiten | Produktionsserver, stabil und für viele Anfragen ausgelegt |
| **Fehlerausgaben** | Ausführlich, mit Details zum Code | Knapp, ohne interne Details |
| **Benutzer im Container** | Oft `root`, der Einfachheit halber | Eigener Benutzer ohne Administratorrechte |
| **Konfiguration** | Lokale `.env` | Von der Betriebsplattform gesetzt |

Ein Entwicklungsserver mit Fehlerseite (Debugger) darf im Betrieb nie erreichbar sein. Über eine solche Seite lässt sich unter Umständen Code auf dem Server ausführen.

![Entwicklung mit Bind Mount und Entwicklungsserver im Vergleich zum Betrieb mit Code im Image, Produktionsserver und eigenem Benutzer.](./bilder/entwicklung-vs-betrieb.svg)

### Ein Image für den Betrieb

Ein gutes Betriebsimage ist klein, enthält nur, was zur Laufzeit nötig ist, und läuft mit möglichst wenigen Rechten:

- **Schlankes Basis-Image** mit fester Version, z. B. eine `-slim`- oder `-alpine`-Variante.
- **Produktionsserver** statt Entwicklungsserver als `CMD`.
- **Eigener Benutzer:** Mit `RUN useradd …` einen Benutzer anlegen und mit `USER` zu ihm wechseln. Gelingt einem Angreifer der Einbruch in die Anwendung, hat er im Container keine Administratorrechte. Das ist in der Praxis wichtig, wird an der LB 1 aber nicht verlangt.
- **Standardwerte für den Betrieb** mit `ENV`, z. B. `ENV APP_ENV=production`. Für die Entwicklung kann man sie beim Start überschreiben.

Den Startbefehl aus `CMD` kannst du beim Start überschreiben, indem du nach dem Image-Namen einen anderen Befehl angibst. So lässt sich dasselbe Image auch für die Entwicklung starten: `docker run … mein-image:2.0 <anderer Befehl>`.

### Ausblick: Multi-Stage-Build

Manche Anwendungen brauchen zum Bauen Werkzeuge, die zur Laufzeit überflüssig sind, z. B. einen Compiler. Ein **Multi-Stage-Build** verwendet dafür mehrere `FROM`-Anweisungen in einem `Dockerfile`: In der ersten Stufe wird gebaut, in die zweite wird nur das Ergebnis kopiert. Das Betriebsimage bleibt dadurch klein.

```dockerfile
FROM golang:1.23 AS build
WORKDIR /src
COPY . .
RUN go build -o /server .

FROM gcr.io/distroless/base-debian12
COPY --from=build /server /server
CMD ["/server"]
```

## Beispiel

Ein Team entwickelt eine Node.js-Anwendung. In der Entwicklung startet es den Container mit Bind Mount und dem Entwicklungsserver, der bei jeder Änderung neu lädt:

```bash
docker run -d -p 3000:3000 -v "$(pwd):/app" -e NODE_ENV=development shop:1.4 npm run dev
```

Für den Betrieb enthält dasselbe Image den Code, läuft als Benutzer `node` und startet mit `CMD ["node", "server.js"]`. Die Zugangsdaten zur Datenbank setzt die Betriebsplattform beim Start als Umgebungsvariable. Das Team testet ein einziges Image und setzt genau dieses im Betrieb ein.

## Weiterführende Quellen

- [Docker Docs: Set environment variables](https://docs.docker.com/reference/cli/docker/container/run/#env)
- [Docker Docs: Bind mounts](https://docs.docker.com/engine/storage/bind-mounts/)
- [Docker Docs: Multi-stage builds](https://docs.docker.com/build/building/multi-stage/)
- [The Twelve-Factor App: Config](https://12factor.net/config)
