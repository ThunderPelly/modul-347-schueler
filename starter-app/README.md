# Starter-App: Support-Tickets

Eine kleine Web-Anwendung in Python (Flask), die du in Modul 347 containerisierst. Sie zeigt eine Ticketliste an und lässt dich neue Tickets erfassen. Die Tickets liegen nur im Arbeitsspeicher: Nach einem Neustart sind neu erfasste Tickets wieder weg.

## Dateien

| Datei | Inhalt |
|---|---|
| `app.py` | Die Anwendung |
| `requirements.txt` | Benötigte Python-Pakete mit festen Versionen |
| `.env.example` | Beispiel für Konfigurationswerte (ab LE 06) |

Ein `Dockerfile` ist absichtlich nicht enthalten. Du erstellst es in LE 04 selbst.

## Endpunkte

| Pfad | Beschreibung |
|---|---|
| `/` | Webseite mit Ticketliste und Formular |
| `/api/tickets` | Ticketliste als JSON |
| `/health` | Statusprüfung, antwortet mit `{"status": "ok", ...}` |

## Konfiguration

Die App liest folgende Umgebungsvariablen. Ohne Angabe gilt der Standardwert.

| Variable | Standardwert | Bedeutung |
|---|---|---|
| `APP_TITLE` | `Support-Tickets` | Überschrift der Webseite |
| `APP_ENV` | `development` | Umgebung. Bei `development` startet `python app.py` den Entwicklungsserver mit automatischem Neuladen. |
| `APP_VERSION` | `dev` | Angezeigte Version |
| `PORT` | `8000` | Port, auf dem die App lauscht |

## Starten

- **Entwicklung:** `python app.py` startet den Flask-Entwicklungsserver auf Port 8000.
- **Betrieb:** `gunicorn --bind 0.0.0.0:8000 app:app` startet einen Produktionsserver. Der Entwicklungsserver ist für den Betrieb nicht geeignet.
