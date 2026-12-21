---
title: "LE 05 – Registry, Anbieter und Orchestrierung: Wiki"
parent: LE 05 – Registry, Anbieter und Orchestrierung
nav_order: 1
themen:
  - images-registry
  - anbieter-orchestrierung
---

# LE 05 – Registry, Anbieter und Orchestrierung: Wiki

## Lernziele

- Ein eigenes Image mit Metadaten dokumentieren, für eine Registry taggen, hochladen und wieder beziehen.
- Öffentliche und private Registries unterscheiden und Zugangsdaten sicher verwenden.
- Registries und Container-Plattformen anhand von Kriterien vergleichen und eine begründete Empfehlung abgeben.
- Docker, Docker Compose, Kubernetes und Managed Container Services einordnen und voneinander abgrenzen.

> **Merke:** Eine Registry ist für Images, was ein Git-Server für Code ist: der gemeinsame Ort, an dem Versionen abgelegt und von anderen bezogen werden.

## Grundlagen

### Images veröffentlichen

Ein Image auf deinem Rechner nützt anderen nichts. Damit ein Server oder eine Kollegin es starten kann, lädst du es in eine **Registry** hoch. Der Ablauf hat drei Schritte:

1. **Taggen:** Der Image-Name muss die Registry enthalten, sonst weiss Docker nicht, wohin das Image gehört. Mit `docker tag` erhält ein bestehendes Image einen zusätzlichen Namen.
2. **Anmelden:** Für private Registries und zum Hochladen braucht es eine Anmeldung mit `docker login`.
3. **Hochladen und beziehen:** `docker push` lädt das Image hoch, `docker pull` bzw. `docker run` bezieht es wieder.

```bash
docker tag bibliothek:2.0 registry.example.ch/team-a/bibliothek:2.0
docker login registry.example.ch
docker push registry.example.ch/team-a/bibliothek:2.0
```

Docker lädt nur Schichten hoch, die in der Registry noch fehlen. Ein Basis-Image wie `python:3.12-slim` wird deshalb nicht bei jeder Version erneut übertragen.

![Ablauf vom Entwicklungsrechner über die Registry zum Server: taggen, anmelden, hochladen, beziehen und starten.](./bilder/registry-push-pull.svg)

### Eine Registry selbst betreiben

Eine Registry ist selbst ein Dienst und lässt sich als Container starten, z. B. mit dem offiziellen Image `registry:2`. Unternehmen betreiben so eigene Registries im internen Netz; für den produktiven Einsatz gibt es umfangreichere Lösungen wie Harbor. Zum Üben reicht eine lokale Registry auf `localhost`, für die keine Anmeldung nötig ist.

Über die Web-Schnittstelle einer Registry lässt sich der Inhalt abfragen:

- `http://<registry>/v2/_catalog` listet die Repositories.
- `http://<registry>/v2/<repository>/tags/list` listet die Tags eines Repositorys.

### Öffentliche und private Registries

| | Öffentliche Registry bzw. öffentliches Repository | Private Registry bzw. privates Repository |
|---|---|---|
| **Zugriff** | Alle dürfen Images beziehen | Nur berechtigte Personen und Systeme |
| **Einsatz** | Open-Source-Software, offizielle Basis-Images | Eigene Anwendungen eines Unternehmens |
| **Beispiele** | Offizielle Images auf Docker Hub | Privates Repository auf Docker Hub oder GHCR, Azure Container Registry, eigene Registry im Firmennetz |

Viele Anbieter bieten beides an: Ein Konto kann öffentliche und private Repositories enthalten.

### Zugangsdaten sicher verwenden

Für die Anmeldung an Cloud-Registries verwendest du statt deines Passworts ein **Zugriffstoken** mit möglichst wenigen Rechten, z. B. nur zum Lesen und Schreiben von Paketen.

- Übergib Tokens über die Standardeingabe statt über die Kommandozeile, damit sie nicht im Verlauf landen: `docker login <registry> -u <name> --password-stdin`.
- Tokens gehören nie in ein `Dockerfile`, ein Image, ein Repository oder einen Screenshot.
- Ein Token, das versehentlich veröffentlicht wurde, sofort beim Anbieter widerrufen.

### Images dokumentieren

Wer ein Image aus einer Registry bezieht, will wissen, was es enthält und woher es stammt. Dafür gibt es zwei Möglichkeiten:

- **Labels im Image:** Mit `LABEL` im `Dockerfile` hinterlegst du Metadaten. Verbreitet sind die standardisierten Schlüssel `org.opencontainers.image.*`, z. B. `title`, `description`, `version` und `source`. Mit `docker inspect` lassen sie sich auslesen.
- **Beschreibung in der Registry:** Die meisten Registries zeigen zu einem Repository eine Beschreibung oder ein README an, z. B. mit Startbefehl, Port und Konfiguration.

```dockerfile
LABEL org.opencontainers.image.title="Bibliothek" \
      org.opencontainers.image.version="2.0"
```

### Anbieter vergleichen

Eine Auswahl verbreiteter Registries und Plattformen:

| Anbieter | Art |
|---|---|
| Docker Hub | Registry des Docker-Herstellers, Standard-Registry von Docker |
| GitHub Container Registry (GHCR) | Registry, eng mit GitHub-Repositories und GitHub Actions verbunden |
| Azure Container Registry, Amazon ECR, Google Artifact Registry | Registries der grossen Cloud-Anbieter, in deren Rechenzentrumsregionen betrieben |
| Eigene Registry (z. B. `registry:2`, Harbor) | Im eigenen Netz betrieben, volle Kontrolle, eigener Betriebsaufwand |

Welcher Anbieter passt, hängt von den Anforderungen ab. Bewährte **Kriterien** sind:

- **Kosten:** kostenloses Kontingent, Preis für Speicher und Datenübertragung
- **Private Repositories:** möglich und in welchem Umfang?
- **Standort und Datenschutz:** In welchem Land liegen die Daten? Passt das zu den Vorgaben des Unternehmens und zum Datenschutzgesetz?
- **Integration:** Anbindung an Git-Plattform, Build-Pipeline und Zielplattform
- **Sicherheitsfunktionen:** Zugriffsrechte, Tokens, automatische Prüfung auf Schwachstellen
- **Grenzen:** z. B. Begrenzung der Downloads pro Zeitraum

Preise und Kontingente ändern sich regelmässig. Prüfe sie deshalb immer auf der offiziellen Seite des Anbieters und notiere das Datum.

### Orchestrierung einordnen

Je grösser eine Anwendung und je höher die Anforderungen an Verfügbarkeit, desto mehr Unterstützung braucht der Betrieb. **Orchestrierung** bedeutet, dass ein Werkzeug viele Container automatisch startet, überwacht, verteilt und bei Bedarf ersetzt.

| Werkzeug | Wofür? | Typischer Einsatz |
|---|---|---|
| **Docker (Engine / CLI)** | Einzelne Container auf einem Rechner starten und verwalten | Ausprobieren, einzelner Dienst |
| **Docker Compose** | Mehrere zusammengehörende Container auf **einem** Rechner mit einer Datei beschreiben und gemeinsam starten | Entwicklung, kleine Anwendungen auf einem Server |
| **Kubernetes** | Container auf einem **Cluster** aus vielen Rechnern verteilen, skalieren und bei Ausfällen automatisch neu starten | Grosse Anwendungen mit hohen Anforderungen an Verfügbarkeit |
| **Managed Container Service** (z. B. Azure Container Apps, Google Cloud Run, AWS Fargate) | Container in der Cloud ausführen, ohne Server oder Cluster selbst zu betreiben | Dienste mit schwankender Last, wenig eigener Betriebsaufwand |

![Vier Stufen von Docker über Docker Compose und Kubernetes bis zum Managed Container Service: mehr Container, mehr Rechner, mehr Automatisierung.](./bilder/orchestrierung.svg)

Auch Kubernetes gibt es als Cloud-Dienst (z. B. AKS, EKS, GKE). Der Anbieter betreibt dann die Steuerung des Clusters, das Team verwaltet die Anwendungen.

## Beispiel

Eine Gemeinde entwickelt eine kleine Bibliotheks-App. Weil Ausleihdaten Personendaten enthalten, verlangt die Informatikabteilung, dass Images in einer **privaten** Registry mit Datenstandort in der Schweiz liegen. Das Team vergleicht drei Varianten anhand von Kosten, Datenstandort und Betriebsaufwand und entscheidet sich für die Registry eines Cloud-Anbieters in einer Schweizer Region. Eine selbst betriebene Registry wäre ebenfalls möglich gewesen, hätte aber zusätzliche Arbeit für Updates und Sicherungen bedeutet. Die App läuft auf einem einzelnen Server mit Docker Compose; Kubernetes wäre für die geringe Last zu aufwendig.

## Weiterführende Quellen

- [Docker Docs: docker image push](https://docs.docker.com/reference/cli/docker/image/push/)
- [Docker Docs: Registry](https://docs.docker.com/registry/)
- [GitHub Docs: Working with the Container registry](https://docs.github.com/en/packages/working-with-a-github-packages-registry/working-with-the-container-registry)
- [Open Container Initiative: Image annotations](https://github.com/opencontainers/image-spec/blob/main/annotations.md)
- [Kubernetes: Overview](https://kubernetes.io/docs/concepts/overview/)
