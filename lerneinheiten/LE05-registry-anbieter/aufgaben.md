---
title: "LE 05 – Registry, Anbieter und Orchestrierung: Aufgaben"
parent: LE 05 – Registry, Anbieter und Orchestrierung
nav_order: 2
---

# LE 05 – Registry, Anbieter und Orchestrierung: Aufgaben

## Lernziele

Du kannst:

1. Dein eigenes Image mit Labels dokumentieren, in einer Registry veröffentlichen und von dort wieder beziehen.
2. Für eine Situation begründet entscheiden, ob Docker, Docker Compose, Kubernetes oder ein Managed Container Service passt.
3. Einen Containerdienstleister selbstständig recherchieren und anhand von Kriterien einschätzen, für wen er sich eignet.

## Voraussetzungen und Material

- Dein Arbeitsordner `support-app` mit `Dockerfile` und `.dockerignore` aus LE 04.
- [Wiki zu LE 05](./wiki.md), eine laufende Docker-Umgebung und Internetzugang für die Recherche.
- **Zeitbedarf:** 58 Minuten für die Aufgaben. Die übrige Zeit der beiden Lektionen umfasst Ankommen, Einführung, Besprechung, eine mögliche Pause und Reserven.

## Aufgabe 1 – Das eigene Image veröffentlichen

> **Zeit:** 20 Minuten · **Arbeitsform:** einzeln

**Ausgangslage:** Du übst das Veröffentlichen mit einer eigenen Registry, die als Container auf deinem Rechner läuft. Dafür brauchst du kein Konto und kein Token.

**Auftrag:**

1. Starte eine lokale Registry als Container:

   ```bash
   docker run -d --name registry -p 5000:5000 registry:2
   ```

   Ist Port 5000 auf deinem Rechner belegt, verwende einen anderen Host-Port, z. B. `5001:5000`, und passe die folgenden Schritte an.
2. Ergänze dein `Dockerfile` um mindestens drei Labels nach dem Schema `org.opencontainers.image.*`: Titel, Beschreibung und Version. Baue das Image als `support-app:1.2` und prüfe die Labels mit `docker inspect`.
3. Gib dem Image einen zusätzlichen Namen für die Registry auf `localhost:5000` und lade es hoch.
4. Prüfe im Browser, ob das Repository und der Tag in der Registry angekommen sind (siehe Wiki).
5. Lösche das Image mit dem Registry-Namen lokal und starte danach einen Container direkt aus der Registry auf Port `8080`. Prüfe `/health`.
6. Räume auf: Entferne den Container der App und die Registry mit `docker rm -f`.

> **Erwartetes Ergebnis:** Ein Image `support-app:1.2` mit Labels, das in der lokalen Registry liegt und sich von dort starten lässt.

> **Selbstkontrolle:** Zeigt `docker inspect` deine Labels? Listet die Registry dein Repository mit dem Tag `1.2`? Hat Docker beim Start das Image tatsächlich aus der Registry geladen (Ausgabe von `docker run` beachten)?

**Zusatz (freiwillig):** Wenn du ein GitHub-Konto hast, veröffentliche das Image zusätzlich in der GitHub Container Registry (`ghcr.io`). Erstelle dafür ein Token mit möglichst wenigen Rechten und melde dich mit `--password-stdin` an. Das Token gehört in keine Datei, kein Repository und keinen Screenshot. Setze das Paket danach auf privat oder lösche es wieder.

## Aufgabe 2 – Orchestrierung einordnen

> **Zeit:** 8 Minuten · **Arbeitsform:** zu zweit, Besprechung im Plenum

**Auftrag:** Entscheidet für jede Situation, welches Werkzeug am besten passt: **Docker**, **Docker Compose**, **Kubernetes** oder ein **Managed Container Service**. Begründet jede Entscheidung in einem Satz.

1. Ein Lernender will kurz testen, ob ein neues Datenbank-Image auf seinem Laptop startet.
2. Ein Online-Shop mit eigenem Plattform-Team muss zu Spitzenzeiten auf viele Server verteilt werden und darf bei einem Serverausfall nicht ausfallen.
3. Die Support-App soll zusammen mit einer Datenbank auf einem einzelnen Server im Firmennetz laufen.
4. Ein kleines Team stellt eine Anmeldeseite für einen Anlass bereit. Während zwei Wochen gibt es viele Zugriffe, danach fast keine. Das Team will sich nicht um Server kümmern.

> **Erwartetes Ergebnis:** Vier Zuordnungen mit je einer kurzen Begründung.

> **Selbstkontrolle:** Habt ihr bei jeder Situation Anzahl Container, Anzahl Server, Lastverhalten und Betriebsaufwand berücksichtigt?

## Aufgabe 3 – Containerdienstleister recherchieren

> **Zeit:** 30 Minuten · **Arbeitsform:** Gruppen à 2–3 Personen

**Ausgangslage:** Wer Container betreiben will, hat viele Dienstleister zur Auswahl. Jede Gruppe untersucht einen Dienstleister und stellt ihn in **LE 07** der Klasse in 3 Minuten vor. Aus allen Präsentationen entsteht eine gemeinsame Vergleichstabelle, die ihr an der LB 1 als Hilfsmittel verwenden dürft.

**Dienstleister** (die Lehrperson teilt zu):

- Docker Hub
- GitHub (GitHub Container Registry)
- Microsoft Azure
- Amazon Web Services (AWS)
- Google Cloud
- ein Anbieter mit Sitz in der Schweiz (selbst auswählen und mit der Lehrperson absprechen)

**Auftrag:** Erstellt einen **Steckbrief** (max. 3 Folien oder eine Markdown-Seite) mit folgenden Punkten:

1. **Angebot:** Bietet der Dienstleister eine Registry für Images an? Kann er Container auch ausführen? Wie heissen die Dienste?
2. **Öffentlich oder privat:** Sind private Images möglich?
3. **Standort:** In welchen Ländern bzw. Regionen werden die Daten gespeichert? Ist die Schweiz oder die EU wählbar?
4. **Kosten:** Gibt es ein Gratis-Angebot? Wie wird abgerechnet? Notiert Quelle und Datum.
5. **Einstieg:** Was braucht man, um zu starten (Konto, Kreditkarte, Werkzeuge)?
6. **Empfehlung:** Für wen eignet sich der Dienstleister, und für wen nicht? Würdet ihr ihn der Muster AG empfehlen (KMU in Luzern, Images nicht öffentlich, kleines Budget, kein eigener Server)?

Verwendet die offiziellen Seiten der Anbieter als Quelle. Legt den Steckbrief am Ende der Lektion im Abgabekanal der Lehrperson ab.

> **Erwartetes Ergebnis:** Ein Steckbrief mit allen sechs Punkten und Quellen, bereit für eine Präsentation von 3 Minuten in LE 07.

> **Selbstkontrolle:** Könnte eine andere Gruppe allein mit eurem Steckbrief entscheiden, ob der Dienstleister für die Muster AG passt?

## Abgabe

Halte die Ausgabe von `docker inspect` mit deinen Labels, einen Nachweis aus der Registry (Screenshot oder Ausgabe) und die Zuordnungen aus Aufgabe 2 in einem Dokument fest. Der Steckbrief aus Aufgabe 3 wird pro Gruppe abgegeben. Reiche beides über den von der Lehrperson bezeichneten Abgabekanal ein. Achte darauf, dass auf Screenshots keine Tokens sichtbar sind.

## Selbsttest

Überprüfe zum Abschluss dein Wissen mit dem [Selbsttest zu LE 05]({{ '/lerneinheiten/LE05-registry-anbieter/selbsttest/' | relative_url }}). Plane dafür etwa fünf Minuten ein. Der Test ist nicht benotet und kann beliebig oft wiederholt werden.
