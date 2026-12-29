---
title: Leistungsbeurteilung
nav_order: 4
---

# Leistungsbeurteilung

Die Modulnote setzt sich aus zwei praktischen Einzelprüfungen zusammen. Beide zählen je 50 %. Grundlage sind die Vorgaben der ICT-Berufsbildung für Modul 347 (LBV 347-2).

| Prüfung | Termin | Inhalt | Vorbereitung |
|---|---|---|---|
| **LB 1** | Fr 23. April 2027 | Einen Einzelservice für Entwicklung und Betrieb containerisieren | LE 01–06, Probe-LB 1 am Fr 16. April |
| **LB 2** | Fr 11. Juni 2027 | Mehrdienst-Komposition mit Docker Compose und Testkonzept | LE 03, LE 09–13, Probe-LB 2 am Fr 4. Juni |

Das Bewertungsraster für LB 2 wird in LE 12 bekanntgegeben.

## LB 1 – Einzelservice containerisieren

### Ablauf

- **Dauer:** 60 Minuten, Einzelarbeit am eigenen Gerät mit lauffähigem Docker.
- **Ausgangslage:** Du erhältst den Ordner einer kleinen Webanwendung in Python, die du noch nicht kennst, mit einem README und einer Liste von Anforderungen.
- **Aufgaben:** Fragen zu Containertechnologien, Komponenten und Werkzeugen sowie ein praktischer Teil, in dem du die Anwendung containerisierst.
- **Abgabe:** Der Ordner der Anwendung mit deinem `Dockerfile`, deiner `.dockerignore` und deinen Antworten als ZIP, ohne die Datei `.env`.
- **Hilfsmittel:** Eigene Unterlagen, dieses Wiki, offizielle Dokumentation und Internet. Kommunikation mit anderen Personen ist nicht erlaubt. Die Regel zu KI-Assistenten steht in der Aufgabenstellung.

### Bewertungsraster

| Kriterium | Gewicht | Was wird beurteilt? |
|---|---:|---|
| **K1** Containertechnologien erläutern | 10 % | Du nennst Vorteile von Containern gegenüber virtuellen Maschinen, beurteilst Aussagen dazu und erklärst Image und Container. |
| **K2** Benötigte Komponenten bestimmen | 20 % | Du bestimmst für eine einzelne Anwendung Basis-Image, Ports, Umgebungsvariablen und Geheimnisse, entscheidest, was nicht ins Image gehört, und schätzt ein, welche Daten verloren gehen. |
| **K3** Frameworks und Tools erläutern | 10 % | Du empfiehlst anhand von Kriterien einen Containerdienstleister (die Vergleichstabelle aus LE 07 ist erlaubt) und begründest, ob Docker, Docker Compose, Kubernetes oder ein Managed Service passt. |
| **K4** Applikation für Entwicklung und Betrieb virtualisieren | 60 % | Du erstellst ein funktionierendes Betriebsimage, startest die Anwendung für den Betrieb und für die Entwicklung und notierst, wie du sie ausliefern würdest. Details siehe unten. |

**K4 im Detail** (60 Punkte):

| Teil | Punkte | Beurteilt wird |
|---|---:|---|
| Betriebsimage | 25 | `Dockerfile` und `.dockerignore`: Image baut und startet; Cache-freundliche Reihenfolge; Produktionsserver; dokumentierter Port; nur was für den Betrieb nötig ist, gelangt ins Image |
| Entwicklung | 12 | Ein mitgeliefertes `Dockerfile.dev` bauen und mit Bind Mount starten; Änderungen ohne Neubauen sichtbar |
| Betrieb | 15 | Start mit Port-Weiterleitung und Konfiguration aus einer Datei; Nachweis, dass die Anwendung läuft |
| Auslieferung | 8 | Befehle aufschreiben, mit denen das Image in einer Registry veröffentlicht wird (nicht ausführen) |

Die Teile hängen möglichst wenig voneinander ab: Funktioniert dein Betriebsimage nicht, darfst du für den Betrieb das Entwicklungsimage verwenden und verlierst nur die Punkte des Betriebsimages. Ein eigener Benutzer (`USER`) und Labels werden nicht verlangt.

Bei Folgefehlern wird nur einmal abgezogen. Fachlich korrekte Alternativen werden akzeptiert. Die Note wird linear aus den Punkten berechnet, gemäss den Vorgaben des BBZW.

### So bereitest du dich vor

- [ ] Docker läuft auf deinem Gerät: `docker run hello-world` funktioniert.
- [ ] Du hast die Aufgaben aus [LE 04]({{ '/lerneinheiten/LE04-dockerfile/aufgaben/' | relative_url }}), [LE 05]({{ '/lerneinheiten/LE05-registry-anbieter/aufgaben/' | relative_url }}) und [LE 06]({{ '/lerneinheiten/LE06-entwicklung-betrieb/aufgaben/' | relative_url }}) gelöst und die Selbsttests bestanden.
- [ ] Du kannst ohne Vorlage ein Betriebs-`Dockerfile` mit Produktionsserver und Cache-freundlicher Reihenfolge schreiben.
- [ ] Du kennst die Befehle für Taggen, Anmelden und Hochladen in eine Registry.
- [ ] Du hast an der Probe-LB 1 teilgenommen und deine Lücken aufgearbeitet.
- [ ] Du hast die Vergleichstabelle der Containerdienstleister aus LE 07 griffbereit.
- [ ] Die Images sind vorab heruntergeladen: `docker pull python:3.12-slim`.
- [ ] Du hast deine eigenen Notizen und Befehle griffbereit, z. B. aus deinem Repository.
