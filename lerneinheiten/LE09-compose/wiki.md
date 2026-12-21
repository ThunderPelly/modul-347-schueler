---
title: "LE 09 – Mehrere Dienste mit Docker Compose: Wiki"
parent: "LE 09 – Mehrere Dienste mit Docker Compose"
nav_order: 1
---

# LE 09 – Mehrere Dienste mit Docker Compose: Wiki

> **In Arbeit:** Dieses Wiki ist ein Entwurf. Erklärungen, Beispiele und Grafiken werden vor der Lektion ergänzt.

## Lernziele

Du kannst:

1. aus einem Architekturdiagramm eine `compose.yaml` mit mehreren Diensten ableiten;
2. eine Komposition mit Docker Compose starten, überwachen und wieder entfernen;
3. erklären, wie sich Dienste in einem Compose-Netzwerk über ihren Namen finden.

## Grundlagen (Entwurf)

### Warum Docker Compose?

- Mehrere `docker run`-Befehle mit vielen Optionen sind fehleranfällig.
- Eine `compose.yaml` beschreibt alle Dienste, Ports, Variablen und Abhängigkeiten an einem Ort und gehört ins Repository.

### Aufbau einer `compose.yaml`

```yaml
services:
  web:
    build: .
    ports:
      - "8080:3000"
    environment:
      DB_HOST: db
    depends_on:
      - db
  db:
    image: postgres:17
    environment:
      POSTGRES_PASSWORD: ${DB_PASSWORT}
```

_Wird ergänzt: `image` vs. `build`, `ports`, `environment`, `depends_on`._

### Netzwerk und Service-Discovery

- Compose legt ein eigenes Netzwerk an. Dienste erreichen sich über den **Dienstnamen** (`db`), nicht über `localhost`.
- Nur Dienste mit `ports` sind von aussen erreichbar.

### Wichtige Befehle

| Befehl | Zweck |
|---|---|
| `docker compose up -d` | Alle Dienste bauen bzw. beziehen und starten |
| `docker compose ps` | Status der Dienste |
| `docker compose logs -f <dienst>` | Logs verfolgen |
| `docker compose exec <dienst> sh` | Shell in einem Dienst |
| `docker compose down` | Dienste und Netzwerk entfernen |

## Weiterführende Quellen

- [Docker Docs: Compose file reference](https://docs.docker.com/reference/compose-file/)
