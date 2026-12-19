---
title: "LE 02 – Container-Grundlagen: Wiki"
parent: LE 02 – Container-Grundlagen
nav_order: 1
themen:
  - container-grundlagen
  - images-registry
  - containerbetrieb
  - netzwerk-ports
---

# LE 02 – Container-Grundlagen: Wiki

## Lernziele

- Das Zusammenspiel von **Registry**, **Image**, **Container** und **Container-Runtime** erklären.
- Container-Images über ihren vollständigen Namen (Registry, Namespace, Repository, Tag) einordnen und beziehen.
- Container mit Port-Mapping starten, ihren Zustand und ihre Logs prüfen, Befehle darin ausführen sowie Container und Images sauber stoppen und entfernen.

> **Merke:** Ein Image ist die Vorlage, ein Container die laufende Instanz. Änderungen in der flüchtigen Schreibschicht gehen beim Löschen des Containers verloren.

## Grundlagen

### Vorraussetzungen

Je nach Betriebssystem wird die Container-Runtime unterschiedlich bereitgestellt:

- **Linux:** Hier läuft die **Docker Engine** direkt auf dem Betriebssystem und wird über die Kommandozeile (`docker ...`) bedient.
- **Windows und macOS:** Da Linux-Container einen Linux-Kern benötigen, richtet **Docker Desktop** im Hintergrund automatisch eine schlanke Linux-VM ein und stellt zusätzlich eine grafische Oberfläche sowie die gewohnten Terminal-Befehle bereit.

Ob die Umgebung einsatzbereit ist, lässt sich im Terminal mit `docker version` oder `docker info` prüfen (beide Befehle zeigen Client und laufenden Server/Daemon an).

### Zentrale Bausteine

Damit aus einer verpackten Anwendung ein laufender Dienst wird, greifen vier Bestandteile ineinander:

- **Registry:** Ein zentraler Dienst (z. B. Docker Hub oder GitHub Container Registry), auf dem Container-Images gespeichert und verteilt werden.
- **Image:** Eine unveränderliche (schreibgeschützte), schichtweise aufgebaute Vorlage. Sie bündelt die Anwendung zusammen mit ihrer Laufzeitumgebung, benötigten Bibliotheken und dem Startbefehl.
- **Container:** Eine laufende, isolierte Instanz eines Images. Beim Start erhält jeder Container oben auf den schreibgeschützten Image-Schichten eine eigene, **flüchtige Schreibschicht**. Wird der Container gelöscht, gehen alle darin gespeicherten Änderungen verloren.
- **Container-Runtime / Engine:** Die Software auf dem Host (z. B. Docker Engine), die Images aus einer Registry herunterlädt, Container erstellt, ausführt und verwaltet.

![Zusammenspiel von Registry, lokalem Image und laufenden Containern.](./bilder/registry-image-container.svg)

### Aufbau von Image-Namen und Tags

Ein vollständiger Image-Name folgt dem Schema `registry/namespace/repository:tag`, zum Beispiel `docker.io/library/nginx:1.27-alpine`.

- **Registry:** Wird keine Registry angegeben, nutzt Docker automatisch **Docker Hub** (`docker.io`).
- **Namespace & Repository:** Offizielle Images liegen im speziellen Namespace `library`, der weggelassen werden darf (`nginx:1.27-alpine` entspricht `docker.io/library/nginx:1.27-alpine`).
- **Tag:** Bezeichnet die genaue Version oder Variante (z. B. `alpine` für eine besonders schlanke Linux-Basis). Ohne Tag verwendet Docker automatisch `latest`. In produktiven Umgebungen sollte `latest` vermieden werden, da sich dahinter jederzeit unbemerkt eine neuere Version verbergen kann.

### Netzwerke, Port-Mapping und Lebenszyklus

Container laufen standardmässig isoliert vom Host-Netzwerk. Damit ein Dienst im Container von aussen erreichbar wird, leitet ein **Port-Mapping** (`-p Host-Port:Container-Port`) Anfragen vom Host in den Container weiter. Mehrere Container können intern denselben Port nutzen, solange sie auf unterschiedliche Host-Ports abgebildet werden.

| Befehl                                                      | Wirkung                                                                                                        |
| ----------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------- |
| `docker pull <image>`                                       | Lädt ein Image aus der Registry auf den lokalen Host.                                                          |
| `docker images`                                             | Listet alle lokal vorhandenen Images auf.                                                                      |
| `docker run -d --name <name> -p <host>:<container> <image>` | Startet einen Container im Hintergrund (`-d`), vergibt einen Namen (`--name`) und bildet einen Port ab (`-p`). |
| `docker ps` / `docker ps -a`                                | Zeigt laufende Container (`-a` zeigt zusätzlich gestoppte Container).                                          |
| `docker logs <name>`                                        | Gibt die Konsolenausgaben (`stdout`/`stderr`) des Containers aus.                                              |
| `docker exec -it <name> sh`                                 | Öffnet eine interaktive Shell innerhalb eines laufenden Containers.                                            |
| `docker stop <name>`                                        | Beendet einen laufenden Container kontrolliert.                                                                |
| `docker rm <name>`                                          | Entfernt einen gestoppten Container samt seiner flüchtigen Schreibschicht.                                     |
| `docker rmi <image>`                                        | Entfernt ein lokales Image (erst möglich, wenn kein Container mehr darauf basiert).                            |

## Beispiel

Eine Entwicklerin möchte lokal eine **PostgreSQL-Datenbank** testen, ohne diese direkt auf ihrem Arbeitsrechner zu installieren. Sie startet einen Container aus dem offiziellen Image `postgres:16-alpine` und bildet den lokalen Port `5432` auf den Container-Port `5432` ab:

```bash
docker run -d --name test-db -p 5432:5432 -e POSTGRES_PASSWORD=geheim postgres:16-alpine
```

Über `docker logs test-db` prüft sie, ob die Datenbank bereit ist, und verbindet sich anschliessend mit ihrem Datenbank-Tool über `localhost:5432`. Nachdem sie ihre Tests abgeschlossen hat, stoppt und entfernt sie den Container mit `docker stop test-db` und `docker rm test-db`. Dabei verschwinden auch alle angelegten Testtabellen, weil sie ausschliesslich in der flüchtigen Schreibschicht des Containers lagen.

## Weiterführende Quellen

- [Docker Docs: Docker overview](https://docker.com)
- [Docker Docs: docker run reference](https://docker.com)
- [Docker Learn: What is a container?](https://docker.com)
