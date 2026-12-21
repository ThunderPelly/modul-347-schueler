---
title: "LE 11 – Persistenz, Konfiguration und Betrieb: Wiki"
parent: "LE 11 – Persistenz, Konfiguration und Betrieb"
nav_order: 1
---

# LE 11 – Persistenz, Konfiguration und Betrieb: Wiki

> **In Arbeit:** Dieses Wiki ist ein Entwurf. Erklärungen, Beispiele und Grafiken werden vor der Lektion ergänzt.

## Lernziele

Du kannst:

1. Named Volumes und Bind Mounts unterscheiden und passend einsetzen;
2. eine Komposition über eine `.env`-Datei konfigurieren, ohne Geheimnisse ins Repository zu legen;
3. Restart-Policies und Health Checks einsetzen;
4. Fehler mit Logs, Status, `exec` und `inspect` systematisch finden.

## Grundlagen (Entwurf)

### Daten dauerhaft speichern

| | Named Volume | Bind Mount |
|---|---|---|
| Ort | von Docker verwaltet | Ordner auf dem Host |
| Einsatz | Daten im Betrieb, z. B. Datenbank | Entwicklung (LE 06) |

_Wird ergänzt: `volumes:` in Compose, Unterschied `docker compose down` und `down -v`._

### Konfiguration und Geheimnisse

_Wird ergänzt: `env_file`, Variablen in `compose.yaml`, `.env` in `.gitignore`._

### Robuster Betrieb

_Wird ergänzt: `restart: unless-stopped`, `healthcheck`, `depends_on` mit `condition: service_healthy`._

### Systematische Fehlersuche

_Wird ergänzt: Vorgehen in Schritten mit `docker compose ps`, `logs`, `exec`, `inspect`._

## Weiterführende Quellen

- [Docker Docs: Volumes](https://docs.docker.com/engine/storage/volumes/)
