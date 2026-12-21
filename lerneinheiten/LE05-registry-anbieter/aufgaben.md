---
title: "LE 05 – Registry, Anbieter und Orchestrierung: Aufgaben"
parent: LE 05 – Registry, Anbieter und Orchestrierung
nav_order: 2
---

# LE 05 – Registry, Anbieter und Orchestrierung: Aufgaben

## Lernziele

Du kannst:

1. Dein eigenes Image mit Labels dokumentieren, in einer Registry veröffentlichen und von dort wieder beziehen.
2. Registry-Anbieter anhand von Kriterien vergleichen und eine begründete Empfehlung für ein Szenario abgeben.
3. Für eine Situation begründet entscheiden, ob Docker, Docker Compose, Kubernetes oder ein Managed Container Service passt.

## Voraussetzungen und Material

- Dein Arbeitsordner `support-app` mit `Dockerfile` und `.dockerignore` aus LE 04.
- [Wiki zu LE 05](./wiki.md), eine laufende Docker-Umgebung und Internetzugang für die Recherche.
- **Zeitbedarf:** 45 Minuten für die Aufgaben. Die übrige Zeit der beiden Lektionen umfasst Ankommen, Einführung, Besprechung, eine mögliche Pause und Reserven.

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

## Aufgabe 2 – Registry-Anbieter vergleichen

> **Zeit:** 15 Minuten · **Arbeitsform:** zu zweit

**Ausgangslage:** Die Muster AG, ein KMU mit 40 Mitarbeitenden in Luzern, will die Support-App künftig als Image bereitstellen. Der Quellcode liegt auf GitHub, Images werden später automatisch mit GitHub Actions gebaut. Die Images enthalten keine Personendaten, dürfen aber nicht öffentlich sein. Das Budget ist klein; die IT-Leitung möchte keinen zusätzlichen Server betreiben.

**Auftrag:**

1. Vergleicht **Docker Hub**, **GitHub Container Registry** und **Azure Container Registry** in einer Tabelle anhand von mindestens vier Kriterien aus dem Wiki.
2. Verwendet für Preise und Kontingente die offiziellen Seiten der Anbieter und notiert das Datum eurer Recherche.
3. Gebt eine Empfehlung für die Muster AG ab und begründet sie mit mindestens zwei Kriterien. Nennt einen Nachteil eurer Wahl.

> **Erwartetes Ergebnis:** Eine Vergleichstabelle mit mindestens vier Kriterien, eine begründete Empfehlung und ein genannter Nachteil.

> **Selbstkontrolle:** Bezieht sich eure Begründung auf die Anforderungen der Muster AG statt auf allgemeine Aussagen? Sind eure Preisangaben mit Quelle und Datum belegt?

## Aufgabe 3 – Orchestrierung einordnen

> **Zeit:** 10 Minuten · **Arbeitsform:** zu zweit

**Auftrag:** Entscheidet für jede Situation, welches Werkzeug am besten passt: **Docker**, **Docker Compose**, **Kubernetes** oder ein **Managed Container Service**. Begründet jede Entscheidung in einem Satz.

1. Ein Lernender will kurz testen, ob ein neues Datenbank-Image auf seinem Laptop startet.
2. Ein Online-Shop mit eigenem Plattform-Team muss zu Spitzenzeiten auf viele Server verteilt werden und darf bei einem Serverausfall nicht ausfallen.
3. Die Support-App soll zusammen mit einer Datenbank auf einem einzelnen Server im Firmennetz laufen.
4. Ein kleines Team stellt eine Anmeldeseite für einen Anlass bereit. Während zwei Wochen gibt es viele Zugriffe, danach fast keine. Das Team will sich nicht um Server kümmern.

> **Erwartetes Ergebnis:** Vier Zuordnungen mit je einer kurzen Begründung.

> **Selbstkontrolle:** Habt ihr bei jeder Situation Anzahl Container, Anzahl Server, Lastverhalten und Betriebsaufwand berücksichtigt?

## Abgabe

Halte die Ausgabe von `docker inspect` mit deinen Labels, einen Nachweis aus der Registry (Screenshot oder Ausgabe), die Vergleichstabelle mit Empfehlung und die Zuordnungen aus Aufgabe 3 in einem Dokument fest. Reiche es über den von der Lehrperson bezeichneten Abgabekanal ein; die Lehrperson legt den Termin fest. Achte darauf, dass auf Screenshots keine Tokens sichtbar sind.

## Selbsttest

Überprüfe zum Abschluss dein Wissen mit dem [Selbsttest zu LE 05]({{ '/lerneinheiten/LE05-registry-anbieter/selbsttest/' | relative_url }}). Plane dafür etwa fünf Minuten ein. Der Test ist nicht benotet und kann beliebig oft wiederholt werden.
