---
title: "LE 02 – Container-Grundlagen: Aufgaben"
parent: LE 02 – Container-Grundlagen
nav_order: 2
---

# LE 02 – Container-Grundlagen: Aufgaben

**Zeitbedarf:** ca. 55 Minuten (Aufgabe 1: 15 Min., Aufgabe 2: 25 Min., Aufgabe 3: 15 Min.)  
**Voraussetzungen:** Grundlagen aus LE 01, [Wiki zu LE 02](./wiki.md) sowie eine einsatzbereite Docker-Umgebung (im Terminal prüfbar mit `docker info`).

## Aufgabe 1 – Bausteine & Image-Namen verstehen (15 Min., zu zweit)

1. Erklärt euch gegenseitig in eigenen Worten den Unterschied zwischen **Image** und **Container** anhand einer eigenen Analogie.
2. Zerlegt den Image-Namen `ghcr.io/beispiel-org/support-app:2.1-slim` in seine Bestandteile (Registry, Namespace, Repository, Tag).
3. Erklärt, warum der Tag `latest` in produktiven Umgebungen problematisch sein kann.

## Aufgabe 2 – Webserver starten, prüfen und anpassen (25 Min., einzeln)

1. Beziehe das offizielle Image `nginx:alpine` mit `docker pull` und prüfe mit `docker images` seine Grösse.
2. Starte daraus einen Container im Hintergrund namens `mein-web` und leite deinen lokalen Port `8080` auf Port `80` des Containers um.
3. Öffne im Browser `http://localhost:8080` und prüfe anschliessend mit `docker logs mein-web`, ob dein Zugriff protokolliert wurde.
4. Verbinde dich mit `docker exec -it mein-web sh` in den Container und ändere die Startseite:

   ```sh
   echo "<h1>Hallo Modul 347</h1>" > /usr/share/nginx/html/index.html
   ```

   Verlasse die Shell mit `exit` und lade die Seite im Browser neu.

## Aufgabe 3 – Flüchtigkeit & Aufräumen erleben (15 Min., einzeln)

1. Stoppe den Container `mein-web` und entferne ihn vollständig.
2. Starte einen neuen Container `mein-web-2` aus demselben Image `nginx:alpine` auf Port `8080`.
3. Öffne `http://localhost:8080`: Warum erscheint wieder die Standard-Nginx-Seite statt deiner Überschrift? Notiere deine Erklärung in zwei Sätzen.
4. Räume am Ende deine Umgebung auf: Stoppe und entferne `mein-web-2` und lösche das lokale Image `nginx:alpine`.

## Selbsttest

Überprüfe zum Abschluss dein Wissen mit dem [Selbsttest zu LE 02]({{ '/lerneinheiten/LE02-container-grundlagen/selbsttest/' | relative_url }}). Plane dafür etwa fünf Minuten ein. Der Test ist nicht benotet und kann beliebig oft wiederholt werden.
