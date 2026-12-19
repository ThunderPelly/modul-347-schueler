---
title: "LE 03 – Architektur: Wiki"
parent: LE 03 – Architektur
nav_order: 1
themen:
  - architektur
  - monolithen-microservices
  - container-komposition
  - netzwerk-ports
  - skalierung
---

# LE 03 – Architektur: Wiki

## Lernziele

- **Monolithische** und **Microservice-Architekturen** bezüglich Aufbau, Skalierung, Wartung und Betrieb vergleichen.
- Für eine Anwendung begründen, welche Architektur und Container-Komposition geeignet ist.
- Dienste, Schnittstellen und Abhängigkeiten einer mehrteiligen Anwendung strukturiert skizzieren.

> **Merke:** Ein Monolith beschreibt eine zusammenhängende Anwendungsarchitektur – nicht zwingend einen einzelnen Container.

## Grundlagen

### Monolithische Architektur

Bei einem **Monolithen** sind alle Funktionen einer Anwendung – etwa Benutzeroberfläche, Geschäftslogik und Datenzugriff – in einer einzigen, zusammenhängenden Codebasis gebündelt und werden als ein gemeinsames Paket bereitgestellt.

- **Vorteile:** Einfacher Einstieg, unkompliziertes lokales Testen, wenig Netzwerk-Overhead zwischen den Programmteilen und übersichtlicher Betrieb bei kleinen Teams.
- **Nachteile:** Wird die Anwendung grösser, wird der Code unübersichtlich. Schon eine kleine Änderung erfordert das erneute Bauen und Ausrollen der gesamten Anwendung. Einzelne stark belastete Teile lassen sich nicht unabhängig voneinander skalieren.

### Microservice-Architektur

Bei einer **Microservice-Architektur** wird eine Anwendung in mehrere kleine, fachlich abgegrenzte Dienste zerlegt (z. B. Benutzerverwaltung, Ticket-Verwaltung, Benachrichtigungsdienst). Jeder Dienst läuft in einem eigenen Prozess (oft in einem eigenen Container), besitzt im Idealfall seine eigene Datenhaltung und kommuniziert über klar definierte Schnittstellen (z. B. HTTP/REST-APIs oder Nachrichtenwarteschlangen) mit anderen Diensten.

- **Vorteile:** Dienste lassen sich unabhängig voneinander entwickeln, aktualisieren und bei hoher Last gezielt skalieren. Ein Fehler in einem Nebendienst legt nicht zwingend die gesamte Anwendung lahm.
- **Nachteile:** Deutlich höherer Betriebsaufwand (Netzwerkkommunikation, Fehlersuche über mehrere Dienste hinweg, Datenkonsistenz, Monitoring). Für kleine Anwendungen oder kleine Teams entsteht oft unnötige Komplexität.

### Vergleich im Überblick

| Merkmal                   | Monolith                                             | Microservices                                                  |
| ------------------------- | ---------------------------------------------------- | -------------------------------------------------------------- |
| **Aufbau**                | Eine gemeinsame Codebasis und Bereitstellungseinheit | Mehrere unabhängige, fachlich getrennte Dienste                |
| **Skalierung**            | Nur die gesamte Anwendung als Ganzes skalierbar      | Einzelne Dienste lassen sich gezielt vervielfachen             |
| **Änderungen & Updates**  | Gesamtes Paket neu bauen und ausrollen               | Einzelne Dienste unabhängig aktualisierbar                     |
| **Betrieb & Komplexität** | Zu Beginn einfach, bei Wachstum schwerfällig         | Von Anfang an höherer Aufwand für Netzwerke, Tests und Betrieb |

![width:820](./bilder/monolith-vs-microservices.svg)

### Container-Komposition: Ein Container pro Aufgabe

Auch wenn eine Anwendung nicht aus dutzenden Microservices besteht, gilt in der Containerwelt das Prinzip **«Ein Hauptprozess pro Container»**: Webserver, Anwendungslogik und Datenbank laufen meist in getrennten Containern, damit sie unabhängig aktualisiert, neu gestartet und konfiguriert werden können.

![width:820](./bilder/container-komposition.svg)

## Beispiel

Ein Online-Shop startet als kleiner **Monolith** (Webshop + Datenbank in zwei Containern). Während einer Rabattaktion bricht nur die Produktsuche unter der hohen Last zusammen, während der Bestellvorgang kaum ausgelastet ist. In einer **Microservice-Architektur** kann das Team den Suchdienst herauslösen und in drei parallelen Containern betreiben, ohne die Bestellabwicklung oder die Benutzerverwaltung ebenfalls vervielfachen zu müssen.

## Weiterführende Quellen

- [Red Hat: What are microservices?](https://redhat.com)
- [Docker Docs: Multi-container applications](https://docker.com)
