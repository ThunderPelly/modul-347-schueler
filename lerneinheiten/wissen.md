---
title: Wissenslandkarte
parent: Lerneinheiten
nav_order: 0
---

# Wissenslandkarte

Finde Wiki-Erklärungen nach Thema. Die passenden Lerneinheiten werden automatisch anhand ihrer Themen-IDs verlinkt.

{% assign wiki_seiten = site.pages | sort: "url" %}
{% for thema in site.data.wissensthemen %}
## {{ thema.titel }}

{% for wiki in wiki_seiten -%}
{% if wiki.themen -%}
{% if wiki.themen contains thema.id -%}
- [{{ wiki.title }}]({{ wiki.url | relative_url }})
{% endif -%}
{% endif -%}
{% endfor %}
{% endfor %}
