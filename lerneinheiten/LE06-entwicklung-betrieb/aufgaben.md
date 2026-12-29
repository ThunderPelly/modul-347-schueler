---
title: "LE 06 – Entwicklung und Betrieb: Aufgaben"
parent: LE 06 – Entwicklung und Betrieb
nav_order: 2
---

# LE 06 – Entwicklung und Betrieb: Aufgaben

## Lernziele

Du kannst:

1. Die Starter-App über Umgebungsvariablen und eine `.env`-Datei konfigurieren, ohne das Image neu zu bauen.
2. Begründen, warum Zugangsdaten nicht in ein `Dockerfile` oder Image gehören.
3. Die App mit einem Bind Mount im Entwicklungsmodus betreiben und Änderungen ohne Neubauen testen.
4. Ein Image für den Betrieb mit Produktionsserver und eigenem Benutzer erstellen und dokumentieren, wie es gestartet wird.

## Voraussetzungen und Material

- Dein Arbeitsordner `support-app` mit `Dockerfile`, `.dockerignore` und dem Image `support-app:1.2` aus LE 05.
- [Wiki zu LE 06](./wiki.md) und das `README.md` der Starter-App (Abschnitt «Konfiguration»).
- **Zeitbedarf:** 45 Minuten für die Aufgaben. Die übrige Zeit der beiden Lektionen umfasst Ankommen, Einführung, Besprechung, eine mögliche Pause und Reserven.

> **Tipp:** Verwende für jede Aufgabe einen eigenen Container-Namen und Host-Port oder entferne den vorherigen Container mit `docker rm -f <name>`, bevor du weiterarbeitest.

## Aufgabe 1 – Konfiguration von aussen

> **Zeit:** 12 Minuten · **Arbeitsform:** einzeln

**Auftrag:**

1. Starte `support-app:1.2` auf Port `8080` und setze dabei mit `-e` einen eigenen Titel und die Version `1.2`. Prüfe die Startseite und `/health`.
2. Kopiere `.env.example` nach `.env` und passe die Werte an. Starte einen zweiten Container auf Port `8081`, diesmal mit `--env-file`. Prüfe, ob die Werte aus deiner `.env` erscheinen.
3. Zeige mit `docker exec <name> env`, welche Variablen im zweiten Container gesetzt sind.
4. Prüfe, ob deine `.dockerignore` die Datei `.env` ausschliesst. Begründe in zwei Sätzen, warum ein Datenbank-Passwort weder als `ENV` im `Dockerfile` noch in einer Datei im Image stehen darf.

> **Erwartetes Ergebnis:** Zwei laufende Container aus demselben Image mit unterschiedlicher Konfiguration und eine kurze Begründung zu Geheimnissen.

> **Selbstkontrolle:** Hast du für die unterschiedliche Konfiguration das Image neu gebaut? Falls ja: Lies im Wiki nach, wie es ohne Neubauen geht.

## Aufgabe 2 – Entwickeln mit Bind Mount

> **Zeit:** 15 Minuten · **Arbeitsform:** einzeln

**Auftrag:**

1. Entferne die Container aus Aufgabe 1.
2. Starte `support-app:1.2` im Ordner `support-app` mit einem Bind Mount, der deinen Arbeitsordner nach `/app` im Container einblendet, und mit `APP_ENV=development`. Verwende Port `8080` und den Container-Namen `support-dev`.
3. Verfolge die Logs mit `docker logs -f support-dev` in einem zweiten Terminal.
4. Ändere in `app.py` etwas Sichtbares, z. B. den Text des Knopfs «Erfassen». Speichere und lade die Seite neu, **ohne** das Image neu zu bauen.
5. Notiere zwei Gründe, warum dieser Container so nicht im Betrieb laufen darf. Die Logs und das Wiki helfen dir.

> **Erwartetes Ergebnis:** Eine Änderung in `app.py` ist nach dem Speichern im Browser sichtbar, ohne dass ein neues Image gebaut wurde. Zwei begründete Unterschiede zum Betrieb.

> **Selbstkontrolle:** Zeigen die Logs, dass die Änderung erkannt und die App neu geladen wurde? Ist dir klar, woher der Container den geänderten Code hat?

## Aufgabe 3 – Ein Image für den Betrieb

> **Zeit:** 18 Minuten · **Arbeitsform:** einzeln

**Auftrag:**

1. Entferne den Container `support-dev`.
2. Passe dein `Dockerfile` für den Betrieb an:
   - `APP_ENV=production` als Standardwert
   - der Produktionsserver aus dem `README.md` der Starter-App als Startbefehl
   - ein eigener Benutzer ohne Administratorrechte (Vertiefung, nicht Teil der LB 1)
   - die Version in deinen Labels auf `2.0` (Vertiefung, nicht Teil der LB 1)
3. Baue das Image als `support-app:2.0` und starte es mit deiner `.env` auf Port `8080`.
4. Prüfe:
   - Zeigt `docker logs` den Produktionsserver statt des Entwicklungsservers?
   - Mit welchem Benutzer läuft der Prozess? Prüfe mit `docker exec <name> whoami`.
   - Antwortet `/health` mit `ok` und der Umgebung `production`?
5. Ergänze das `README.md` in deinem Arbeitsordner um einen Abschnitt «Betrieb» mit dem Startbefehl für `support-app:2.0`, dem Port und den nötigen Umgebungsvariablen.

> **Erwartetes Ergebnis:** Ein Image `support-app:2.0`, das mit Produktionsserver als eigener Benutzer läuft, und ein README-Abschnitt, mit dem eine andere Person die App starten kann.

> **Selbstkontrolle:** Könnte eine Kollegin die App nur mit deinem README-Abschnitt starten? Kannst du mit demselben Image weiterhin entwickeln, indem du beim Start einen anderen Befehl angibst (siehe Wiki)?

## Abgabe

Halte deine Begründung zu Geheimnissen, die zwei Gründe aus Aufgabe 2, dein `Dockerfile` für Version `2.0`, die Ausgabe von `whoami` und deinen README-Abschnitt «Betrieb» in einem Dokument fest. Reiche es über den von der Lehrperson bezeichneten Abgabekanal ein; die Lehrperson legt den Termin fest. Gib deine `.env` nicht ab.

## Selbsttest

Überprüfe zum Abschluss dein Wissen mit dem [Selbsttest zu LE 06]({{ '/lerneinheiten/LE06-entwicklung-betrieb/selbsttest/' | relative_url }}). Plane dafür etwa fünf Minuten ein. Der Test ist nicht benotet und kann beliebig oft wiederholt werden.
