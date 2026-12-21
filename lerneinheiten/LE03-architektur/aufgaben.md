---
title: "LE 03 – Architektur: Aufgaben"
parent: LE 03 – Architektur
nav_order: 2
---

# LE 03 – Architektur: Aufgaben

## Lernziele

Du kannst:

1. Monolithische und Microservice-Architekturen bezüglich Aufbau, Skalierung, Updates und Betriebsaufwand vergleichen.
2. Für ein beschriebenes Szenario begründet zwischen einem Monolithen und einer Microservice-Architektur wählen.
3. Aus funktionalen und betrieblichen Anforderungen die benötigten Komponenten (Container) bestimmen und begründen.
4. Dienste, Abhängigkeiten und Zugriffswege (extern vs. intern) einer mehrteiligen Container-Anwendung skizzieren.

## Voraussetzungen und Material

- Grundkenntnisse aus LE 01 und LE 02 (Container, Images, Ports, flüchtige Schreibschicht und Anforderungen erfassen).
- [Wiki zu LE 03](./wiki.md), Schreibmaterial oder ein digitales Werkzeug (z. B. Excalidraw, draw.io oder Markdown/Mermaid).
- Keine laufende Docker-Installation während der Aufgaben nötig.
- **Zeitbedarf:** 45 Minuten für die Aufgaben. Die übrige Zeit der beiden Lektionen umfasst Ankommen, Einführung, Besprechung, eine mögliche Pause und Reserven.

## Aufgabe 1 – Monolith und Microservices vergleichen

> **Zeit:** 12 Minuten · **Arbeitsform:** einzeln und anschliessend zu zweit

**Auftrag:**

1. Lies das Wiki und erstelle eine eigene Vergleichstabelle für die Merkmale **Aufbau**, **Skalierung**, **Updates / Wartung** sowie **Betriebsaufwand**.
2. Ergänze für den Monolithen und für Microservices je einen konkreten Vorteil und einen Nachteil.
3. Vergleiche deine Ergebnisse mit einer zweiten Person und besprecht Unterschiede.

> **Erwartetes Ergebnis:** Eine Tabelle mit vier Vergleichsmerkmalen und je einem Vor- und Nachteil für beide Architekturansätze.

> **Selbstkontrolle:** Zeigt deine Tabelle für jedes Merkmal einen klaren Unterschied? Sind Vor- und Nachteile für beide Ansätze vorhanden? Prüfe deine Aussagen mit dem Wiki.

## Aufgabe 2 – Architekturwahl begründen

> **Zeit:** 13 Minuten · **Arbeitsform:** zu zweit

**Auftrag:** Beurteilt für beide Szenarien, ob ihr eher einen **Monolithen** (z. B. App-Container + Datenbank-Container) oder eine **Microservice-Architektur** empfehlt. Begründet eure Wahl jeweils mit mindestens zwei Argumenten aus den Rahmenbedingungen:

- **Szenario A (Support-Dienst aus LE 01):** Ein 8-köpfiges Support-Team benötigt einen internen Ticket-Dienst werktags von 08:00 bis 17:00 Uhr. Zwei Entwickelnde pflegen die Anwendung neben anderen Aufgaben; das Budget ist knapp.
- **Szenario B (Nationale Event-Plattform):** Eine Ticket-Plattform hat im Normalbetrieb wenige Zugriffe, muss aber bei Verkaufsstarts innerhalb von Sekunden zehntausende gleichzeitige Platzreservationen verarbeiten, während Statistik- und Rechnungsdienste normal weiterlaufen. Vier getrennte Entwicklungsteams arbeiten parallel an der Plattform.

> **Erwartetes Ergebnis:** Zwei begründete Architekturentscheidungen mit Bezug auf die Rahmenbedingungen.

> **Selbstkontrolle:** Bezieht sich eure Begründung auf Faktoren wie Teamgrösse, Lastverhalten oder Betriebsaufwand statt nur auf technische Schlagworte?

## Aufgabe 3 – Komponenten aus Anforderungen bestimmen und skizzieren

> **Zeit:** 20 Minuten · **Arbeitsform:** zu zweit

**Ausgangslage:** Der Support-Dienst aus LE 01 wird erweitert. Für die neue Version liegen folgende Anforderungen vor:

- **F1:** Mitarbeitende erfassen und bearbeiten Tickets im Browser.
- **F2:** Ändert sich der Status eines Tickets, erhält die Kundin oder der Kunde automatisch eine E-Mail. Der Versand darf die Bedienung nicht verlangsamen.
- **F3:** Tickets bleiben dauerhaft gespeichert, auch wenn Container neu gestartet oder aktualisiert werden.
- **B1:** Von aussen ist nur verschlüsselter Zugriff (HTTPS) möglich. Das Zertifikat wird an einer einzigen Stelle verwaltet.
- **B2:** Die gespeicherten Tickets dürfen nicht direkt aus dem Internet erreichbar sein.
- **B3:** Das Team ist klein (zwei Entwickelnde), die Last gering und das Budget knapp.

**Auftrag:**

1. Bestimmt aus den Anforderungen die benötigten Komponenten (Container). Haltet sie in einer Komponententabelle fest: Komponente, Aufgabe, begründende Anforderung(en), Zugriff (extern/intern), dauerhafte Daten (ja/nein).
2. Zeichnet ein einfaches Architekturdiagramm mit allen Komponenten. Zeigt mit Pfeilen, welche Komponente auf welche andere zugreift (Richtung der Anfrage / Abhängigkeit).
3. Markiert deutlich, welche Komponente von aussen erreichbar sein muss und welche nur im internen Netz kommunizieren.

> **Erwartetes Ergebnis:** Eine Komponententabelle, in der jede Komponente auf mindestens eine Anforderung verweist, und eine übersichtliche Skizze (auf Papier oder digital) mit klaren Pfeilrichtungen und einer sichtbaren Grenze zwischen externem und internem Zugriff.

> **Selbstkontrolle:** Ist jede Anforderung F1–B3 mindestens einer Komponente oder einer bewussten Entscheidung zugeordnet? Hat jede Komponente einen Grund in den Anforderungen? Zeigen die Pfeile, wer die Verbindung aufbaut? Ist der Datenspeicher vor direktem Zugriff von aussen geschützt?

## Abgabe

Halte Vergleichstabelle, Architekturbegründungen, Komponententabelle und Skizze (als Foto, Export oder Diagramm-Code) in einem Dokument fest. Reiche es über den von der Lehrperson bezeichneten Abgabekanal ein; die Lehrperson legt den Termin fest. Verwende keine vertraulichen Angaben aus deinem Betrieb.

## Selbsttest

Überprüfe zum Abschluss dein Wissen mit dem [Selbsttest zu LE 03]({{ '/lerneinheiten/LE03-architektur/selbsttest/' | relative_url }}). Plane dafür etwa fünf Minuten ein. Der Test ist nicht benotet und kann beliebig oft wiederholt werden.
