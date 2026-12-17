# LE 01 – Einstieg: Aufgaben

## Lernziele

Du kannst:

1. Container und virtuelle Maschinen bezüglich Betriebssystemkern, Isolation und Ressourcen vergleichen sowie je einen Vorteil und einen Nachteil nennen.
2. Für einen beschriebenen Einsatz eine begründete Wahl zwischen Container und VM treffen.
3. Funktionale und betriebliche Anforderungen aus einem Fallbeispiel erfassen und offene Fragen formulieren.

## Voraussetzungen und Material

- Grundkenntnisse: Anwendung, Betriebssystem und Server.
- [Wiki zu LE 01](./wiki.md), Schreibmaterial oder ein Textdokument.
- Keine Installation, kein Cloud-Konto und keine persönlichen oder betrieblichen Daten nötig.
- **Zeitbedarf:** 40 Minuten für die Aufgaben. Die übrige Zeit der beiden Lektionen umfasst Ankommen, Einführung, Besprechung, eine mögliche Pause und Reserven.

## Aufgabe 1 – Container und VM vergleichen

**Zeit:** 15 Minuten, einzeln und anschliessend zu zweit.

**Auftrag:**

1. Lies das Wiki und erstelle eine eigene Vergleichstabelle für die Merkmale Betriebssystemkern, Isolation sowie Ressourcen und Start.
2. Ergänze für Container und VM je einen Vorteil und einen Nachteil.
3. Vergleiche deine Ergebnisse mit einer zweiten Person und besprecht Unterschiede.

**Erwartetes Ergebnis:** Eine Tabelle mit drei Vergleichsmerkmalen und je einem Vor- und Nachteil für beide Ansätze.

**Selbstkontrolle:** Ist für jedes Merkmal ein Unterschied beschrieben? Sind Vor- und Nachteile für beide Ansätze vorhanden? Prüfe deine Aussagen mit dem Wiki.

## Aufgabe 2 – Anforderungen erfassen

**Zeit:** 15 Minuten, zu zweit.

**Ausgangslage:** Ein Team aus acht Personen möchte einen internen Dienst für Supportanfragen. Mitarbeitende sollen Anfragen erfassen und deren Status ändern können. Nur berechtigte Personen dürfen darauf zugreifen. Erfasste Anfragen müssen nach einem Neustart noch vorhanden sein. Das Team benötigt den Dienst werktags von 08:00 bis 17:00 Uhr. Ein Budget und eine zulässige Ausfallzeit wurden noch nicht vereinbart.

**Auftrag:**

1. Notiert mindestens zwei funktionale Anforderungen und mindestens zwei Qualitäts- oder Betriebsanforderungen aus der Ausgangslage.
2. Formuliert mindestens zwei offene Fragen an das Team, die für die spätere Umsetzung relevant sind.
3. Markiert allfällige Annahmen ausdrücklich. Wählt noch keine technische Lösung.

**Erwartetes Ergebnis:** Eine Liste mit mindestens vier Anforderungen, deren Kategorie und mindestens zwei offenen Fragen.

**Selbstkontrolle:** Lassen sich eure Anforderungen auf die Ausgangslage zurückführen? Sind unbekannte Werte als Frage oder Annahme gekennzeichnet? Könnte jemand grundsätzlich prüfen, ob die formulierten Anforderungen erfüllt sind?

## Aufgabe 3 – Einen Einsatz beurteilen

**Zeit:** 10 Minuten, einzeln.

**Auftrag:** Wähle für jedes Szenario Container oder VM und begründe deine Wahl mit einem technischen Merkmal und einem möglichen Nachteil:

- **A:** Ein Team möchte auf einem Linux-Rechner einen kleinen Linux-Dienst mit seinen Abhängigkeiten für Entwicklung und Tests wiederholt starten.
- **B:** Eine Anwendung benötigt zwingend ein anderes Betriebssystem mit einem eigenen Kern als den des vorhandenen Hosts. Die eingesetzte Virtualisierungsplattform unterstützt dieses Gastbetriebssystem.

**Erwartetes Ergebnis:** Zwei begründete Entscheidungen mit je einem Nachteil.

**Selbstkontrolle:** Erwähnt deine Begründung den benötigten Betriebssystemkern? Ist der genannte Nachteil ein Risiko oder Aufwand, den das Team beachten muss?

## Abgabe

Halte Tabelle, Anforderungsliste und Entscheidungen in einem Dokument fest. Reiche es über den von der Lehrperson bezeichneten Abgabekanal ein; die Lehrperson legt den Termin fest. Verwende keine vertraulichen Angaben aus deinem Betrieb.

## Selbsttest

Überprüfe zum Abschluss dein Wissen mit dem [Selbsttest zu LE 01](https://thunderpelly.github.io/modul-347-schueler/lerneinheiten/LE01-einstieg/selbsttest/). Plane dafür etwa fünf Minuten ein. Der Test ist nicht benotet und kann wiederholt werden.

Der Link funktioniert, sobald GitHub Pages eingerichtet ist. Alternativ lässt sich die [HTML-Datei](./selbsttest/index.html) über einen lokalen Webserver ausführen; die direkte Dateiansicht auf GitHub führt den Test nicht aus.
