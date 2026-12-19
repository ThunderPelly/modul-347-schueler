---
title: "LE 01 – Einstieg: Wiki"
parent: LE 01 – Einstieg
nav_order: 1
themen:
  - virtualisierung
  - anforderungen
  - container-grundlagen
---

# LE 01 – Einstieg: Wiki

## Lernziele

Nach dieser Lerneinheit kannst du Container und virtuelle Maschinen vergleichen, eine einfache Technologieentscheidung begründen und Anforderungen an einen Dienst erfassen.

> **Merke:** Eine VM bringt ein eigenes Gastbetriebssystem mit. Container auf demselben Host teilen sich dessen Betriebssystemkern.

## Warum virtualisieren?

Eine Anwendung benötigt neben ihrem eigenen Code beispielsweise Bibliotheken und eine passende Laufzeitumgebung. Diese Abhängigkeiten und unterschiedliche Systeme können dazu führen, dass sie nicht überall gleich funktioniert. Virtualisierung und Containerisierung bieten unterschiedliche Möglichkeiten, Anwendungen bereitzustellen und voneinander zu trennen.

## Virtuelle Maschinen

Eine **virtuelle Maschine (VM)** stellt einer Anwendung einen virtuellen Rechner zur Verfügung. Ein Hypervisor ermöglicht den Betrieb einer oder mehrerer VMs auf einem physischen Rechner. Jede VM hat normalerweise ein eigenes Gastbetriebssystem mit eigenem Betriebssystemkern.

![Zwei virtuelle Maschinen mit jeweils eigenem Gastbetriebssystem und Kern auf einem Hypervisor.](./bilder/virtuelle-maschinen.svg)

_Beispiel mit einem Typ-1-Hypervisor direkt auf der Hardware. Ein Typ-2-Hypervisor läuft dagegen auf einem Hostbetriebssystem._

Das eignet sich unter anderem, wenn ein anderes Betriebssystem benötigt wird. Die zusätzliche Betriebssysteminstanz benötigt aber Ressourcen und muss selbst aktualisiert und verwaltet werden.

## Container

Ein **Container** ist eine isoliert ausgeführte Umgebung für eine Anwendung und ihre benötigten Bestandteile. Container auf demselben Host teilen sich dessen Betriebssystemkern; sie bringen normalerweise keinen eigenen Gastkern mit. Eine Container-Laufzeitumgebung erstellt und betreibt die Container.

![Zwei Container mit Anwendungen und Abhängigkeiten teilen den Kern des Hostbetriebssystems.](./bilder/container.svg)

_Der Container-Host kann selbst eine virtuelle Maschine sein. Die Laufzeit verwaltet die Container auf diesem Host._

Das erleichtert es, eine Anwendung mit ihren Abhängigkeiten reproduzierbar bereitzustellen. Ein Container ist aber keine vollständige VM: Er benötigt einen kompatiblen Kern und ersetzt weder Sicherheitsmassnahmen noch die Pflege des Hosts.

## Vergleich als Orientierung

| Merkmal              | Virtuelle Maschine                                                                            | Container                                                                           |
| -------------------- | --------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------- |
| Betriebssystemkern   | Eigener Gastkern je VM                                                                        | Teilt den Kern des Hosts                                                            |
| Isolation            | Trennung über virtualisierte Hardware und Hypervisor                                          | Trennung von Prozessen über Funktionen des Host-Betriebssystems                     |
| Ressourcen und Start | Ein zusätzliches Gastbetriebssystem benötigt Ressourcen; der Start umfasst dessen Hochfahren. | Häufig weniger Overhead und schnellerer Start, abhängig von Anwendung und Umgebung. |
| Betrieb              | Gastbetriebssysteme müssen zusätzlich verwaltet werden.                                       | Host, Laufzeit und Container-Images müssen aktuell und sicher gehalten werden.      |

Die tatsächliche Sicherheit, Geschwindigkeit und Ressourcennutzung hängen von Konfiguration und Einsatz ab. Starke Isolation entsteht nicht automatisch: Beide Ansätze müssen sorgfältig betrieben werden. Auf Windows oder macOS können Linux-Container über eine Linux-VM laufen; innerhalb dieser VM teilen sie weiterhin den Linux-Kern.

## Beispiel

Ein Team entwickelt eine kleine Bildverarbeitung. Auf Entwicklungsrechnern sind unterschiedliche Versionen einer benötigten Bibliothek installiert. Das Team kann die Anwendung und ihre Abhängigkeiten in einem Container-Image bündeln und so die Ausführung vereinheitlichen. Damit ist noch nicht entschieden, wie der Dienst gegen unberechtigten Zugriff geschützt oder wie seine Daten dauerhaft gesichert werden.

## Anforderungen erfassen

Bevor eine Technologie gewählt wird, sollten die Beteiligten klären, was ein Dienst leisten und unter welchen Bedingungen er betrieben werden soll:

| Kategorie | Leitfrage |
|---|---|
| **Funktionale Anforderungen** | Welche Funktionen benötigen die Nutzenden? |
| **Qualitäts- und Betriebsanforderungen** | Welche Erwartungen gibt es beispielsweise an Zugriffsschutz, Datenhaltung (z. B. ob Daten nach einem Neustart erhalten bleiben), Verfügbarkeit oder Ressourcen? |
| **Rahmenbedingungen** | Welche Geräte, Betriebssysteme, Vorgaben oder Budgets sind gegeben? |
| **Offene Fragen** | Welche Angaben fehlen noch, bevor eine Entscheidung möglich ist? |

Anforderungen sollten möglichst konkret und überprüfbar sein. Statt «Der Dienst soll schnell sein» ist eine vereinbarte Antwortzeit für einen definierten Vorgang hilfreicher. Eine solche Zahl darf nicht einfach erfunden werden: Sie muss mit den Beteiligten geklärt werden.

> **Merke:** Erst Anforderungen und offene Fragen klären, dann eine Technologie auswählen.

## Weiterführende Quellen

- [Docker Learn: What is a container?](https://docker.com)
- [Docker Docs: Docker overview](https://docker.com)
- [Red Hat: What is a virtual machine?](https://redhat.com)
