---
title: "LE 12 – Qualitätssicherung und Testkonzept: Wiki"
parent: "LE 12 – Qualitätssicherung und Testkonzept"
nav_order: 1
---

# LE 12 – Qualitätssicherung und Testkonzept: Wiki

> **In Arbeit:** Dieses Wiki ist ein Entwurf. Erklärungen und Beispiele werden vor der Lektion ergänzt.

## Lernziele

Du kannst:

1. ein Testkonzept für eine Container-Komposition aufbauen;
2. typische Testfälle für Container formulieren und durchführen;
3. Konfiguration und Image mit Werkzeugen prüfen.

## Grundlagen (Entwurf)

### Aufbau eines Testkonzepts

| Nr. | Testobjekt | Vorgehen | Erwartetes Ergebnis | Ergebnis |
|---|---|---|---|---|
| T1 | Erreichbarkeit der App | `http://localhost:8080` aufrufen | Startseite wird angezeigt | |

### Typische Testfälle

- Erreichbarkeit und Health Check
- Persistenz nach Neustart
- Netzwerkisolation: Datenbank von aussen nicht erreichbar
- Konfiguration ändern, ohne neu zu bauen

_Wird ergänzt: Beispiele mit Befehlen._

### Werkzeuge

- `docker compose config`: Konfiguration prüfen
- Image-Scan mit Trivy oder Docker Scout (Ausblick)
