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
- **Abgabe:** Der Ordner der Anwendung mit deinem `Dockerfile`, deiner `.dockerignore`, deinen Antworten und dem ergänzten README als ZIP.
- **Hilfsmittel:** Eigene Unterlagen, dieses Wiki, offizielle Dokumentation und Internet. Kommunikation mit anderen Personen ist nicht erlaubt. Die Regel zu KI-Assistenten steht in der Aufgabenstellung.

### Bewertungsraster

| Kriterium | Gewicht | Was wird beurteilt? |
|---|---:|---|
| **K1** Containertechnologien erläutern | 10 % | Du vergleichst Container und virtuelle Maschinen bezogen auf eine Situation, erklärst Image und Container und was mit Daten in einem Container geschieht. |
| **K2** Benötigte Komponenten bestimmen | 20 % | Du leitest aus Anforderungen die Komponenten einer Lösung ab (Aufgabe, Image, Ports, Persistenz), wählst ein Basis-Image begründet und entscheidest, was ins Image gehört und was beim Start oder als Geheimnis von aussen kommt. |
| **K3** Frameworks und Tools erläutern | 10 % | Du wählst anhand von Kriterien eine Registry und begründest, ob Docker, Docker Compose, Kubernetes oder ein Managed Service passt. |
| **K4** Applikation für Entwicklung und Betrieb virtualisieren | 60 % | Du erstellst ein funktionierendes Betriebsimage und startest die Anwendung für den Betrieb und für die Entwicklung. Details siehe unten. |

**K4 im Detail** (60 Punkte):

| Teil | Punkte | Beurteilt wird |
|---|---:|---|
| Betriebsimage | 26 | Image baut und startet; Cache-freundliche Reihenfolge; Produktionsserver; eigener Benutzer ohne Administratorrechte; sinnvolle Standardwerte, Labels und dokumentierter Port |
| Schlankes Image | 5 | Nur was für den Betrieb nötig ist, gelangt ins Image |
| Betrieb | 9 | Start mit Konfiguration aus einer Datei; Geheimnisse nicht im Image; Nachweis, dass die Anwendung läuft |
| Auslieferung | 8 | Image in einer Registry veröffentlichen und daraus starten |
| Entwicklung | 7 | Start mit Bind Mount und Entwicklungsserver, ohne neues Image |
| Dokumentation | 5 | README-Abschnitt, mit dem eine andere Person die Anwendung bauen und starten kann |

Bei Folgefehlern wird nur einmal abgezogen. Fachlich korrekte Alternativen werden akzeptiert. Die Note wird linear aus den Punkten berechnet, gemäss den Vorgaben des BBZW.

### So bereitest du dich vor

- [ ] Docker läuft auf deinem Gerät: `docker run hello-world` funktioniert.
- [ ] Du hast die Aufgaben aus [LE 04]({{ '/lerneinheiten/LE04-dockerfile/aufgaben/' | relative_url }}), [LE 05]({{ '/lerneinheiten/LE05-registry-anbieter/aufgaben/' | relative_url }}) und [LE 06]({{ '/lerneinheiten/LE06-entwicklung-betrieb/aufgaben/' | relative_url }}) gelöst und die Selbsttests bestanden.
- [ ] Du kannst ohne Vorlage ein Betriebs-`Dockerfile` mit Produktionsserver und eigenem Benutzer schreiben.
- [ ] Du hast an der Probe-LB 1 teilgenommen und deine Lücken aufgearbeitet.
- [ ] Die Images sind vorab heruntergeladen: `docker pull python:3.12-slim` und `docker pull registry:2`.
- [ ] Du hast deine eigenen Notizen und Befehle griffbereit, z. B. aus deinem Repository.
