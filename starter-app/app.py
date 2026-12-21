"""Starter-App für Modul 347: ein kleiner Ticket-Dienst für den Support.

Die App ist bewusst einfach gehalten. Sie dient als Grundlage, um eine
Anwendung zu containerisieren. Die Tickets liegen nur im Arbeitsspeicher und
gehen bei einem Neustart verloren.
"""

import os
import socket

from flask import Flask, jsonify, redirect, render_template_string, request, url_for

app = Flask(__name__)

# Konfiguration über Umgebungsvariablen (mit Standardwerten)
APP_TITLE = os.environ.get("APP_TITLE", "Support-Tickets")
APP_ENV = os.environ.get("APP_ENV", "development")
APP_VERSION = os.environ.get("APP_VERSION", "dev")
PORT = int(os.environ.get("PORT", "8000"))

tickets = [
    {"id": 1, "titel": "Drucker im 2. OG druckt nicht", "status": "offen"},
    {"id": 2, "titel": "Passwort zurücksetzen", "status": "erledigt"},
]

SEITE = """<!doctype html>
<html lang="de-CH">
  <head>
    <meta charset="utf-8">
    <title>{{ titel }}</title>
    <style>
      body { font-family: sans-serif; max-width: 40rem; margin: 2rem auto; }
      .info { color: #555; font-size: 0.9rem; }
      .umgebung { padding: 0.1rem 0.4rem; border-radius: 0.3rem; background: #ddd; }
    </style>
  </head>
  <body>
    <h1>{{ titel }}</h1>
    <p class="info">
      Umgebung: <span class="umgebung">{{ umgebung }}</span> ·
      Version: {{ version }} · Host: {{ host }}
    </p>
    <ul>
      {% for t in tickets %}
      <li>#{{ t.id }} {{ t.titel }} ({{ t.status }})</li>
      {% endfor %}
    </ul>
    <form method="post" action="{{ url_for('ticket_erfassen') }}">
      <input name="titel" placeholder="Neues Ticket" required>
      <button type="submit">Erfassen</button>
    </form>
  </body>
</html>
"""


@app.get("/")
def startseite():
    return render_template_string(
        SEITE,
        titel=APP_TITLE,
        umgebung=APP_ENV,
        version=APP_VERSION,
        host=socket.gethostname(),
        tickets=tickets,
    )


@app.post("/tickets")
def ticket_erfassen():
    titel = request.form.get("titel", "").strip()
    if titel:
        tickets.append({"id": len(tickets) + 1, "titel": titel, "status": "offen"})
    return redirect(url_for("startseite"))


@app.get("/api/tickets")
def tickets_api():
    return jsonify(tickets)


@app.get("/health")
def health():
    return jsonify(status="ok", umgebung=APP_ENV, version=APP_VERSION)


if __name__ == "__main__":
    # Entwicklungsserver: nur für die Entwicklung gedacht, nicht für den Betrieb.
    app.run(host="0.0.0.0", port=PORT, debug=APP_ENV == "development")
