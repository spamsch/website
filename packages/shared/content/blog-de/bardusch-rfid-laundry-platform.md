---
title: "Eine RFID-Wäscherei-Plattform für 60 Millionen Scans pro Woche"
description: "Wie ich eine SAP-BTP-Architektur gebaut habe, die 60 Millionen RFID-Events pro Woche aufnimmt und dabei schnell, steuerbar und bereit für den Ausbau zu SaaS bleibt."
draft: false
external: false
date: 2023-11-05
order: 6
tags:
  - project
  - sap
---

Als ein Kunde mich bat, die Logistik einer industriellen Wäscherei zu digitalisieren, klang der Auftrag trügerisch einfach: jeden Scan eines Kleidungsstücks aufnehmen, die Auswertungen für Kunden unter zehn Sekunden halten und das Ganze auf der SAP Business Technology Platform umsetzen. In der Praxis hieß das, jede Woche rund 60 Millionen RFID-Events zu verarbeiten, die Semantik des Alt-ERP zu harmonisieren und einen Weg vom MVP zu SaaS nachzuweisen.

## Die Aufgabe eingrenzen

- **Menge am Edge:** 12 Millionen Kleidungsstücke, fünfmal pro Woche gescannt. Die Events kommen schubweise von den Daten-Gateways.
- **Heterogene Stammdaten:** Ein proprietäres System vermittelt weiterhin die Payloads des On-Premises-ERP, und die müssen neben den neuen Cloud-Diensten bestehen.
- **Auswertungen ohne Verzögerung:** Lagerteams, Vertrieb und Kunden erwarten Dashboards und Alarme in weniger als zehn Sekunden.
- **Regulierter Betrieb:** Zugriffsmodelle, Aufbewahrungsregeln und Audit Trails müssen Industriekunden in ganz Europa genügen.

## Architekturentscheidungen, die gehalten haben

1. **Kyma für Event-first-Services.** Ich habe auf SAP BTP Kyma ein Microservice-Mesh aufgesetzt, mit NATS-Queues als Rückgrat der Ingestion. Functions normalisieren die Payloads, versehen sie mit Metadaten und leiten die Events an die nachgelagerten Prozessoren weiter, ohne die Edge-Gateways zu blockieren.

2. **Gestufte Speicherstrategie.** Die heißen Daten habe ich in SAP HANA Cloud gehalten, mit spaltenorientierter Kompression und adaptiven Indizes. Sobald die Auslastung 40 % erreichte, lagerten geskriptete Jobs ältere Events nach SAP IQ aus. So blieben Ad-hoc-Auswertungen schnell und die Kosten planbar.

3. **Gesteuerte APIs auf der BISS-Semantik.** Ich habe das kanonische Vokabular des Legacy-Proxys wiederverwendet, damit mobile Apps, Kundenportale und ERP-Integrationen dieselbe Sprache sprechen. Token-gesicherte REST-Endpunkte stellen Bestands-, Routen- und SLA-Kennzahlen bereit, ohne doppelte Modellierung.

4. **Infrastruktur als Produkt.** Subaccounts, CI/CD, Monitoring und Runbooks habe ich als vollwertige Liefergegenstände behandelt. Provisionierungspakete hielten Netzwerklayouts, Identity Trust und Release-Takte fest, damit der Betrieb bei bardusch die Plattform übernehmen konnte, ohne an die Hand genommen zu werden.

## Was geliefert wurde

- **Ingestion einsatzbereit:** 90 % der NATS-gestützten Pipeline hatte ich vor dem Massen-Rollout der Geräte produktionsreif, einschließlich Deduplizierung, Replay und Fehlersimulation.
- **Stammdaten-Services:** Die Kunden- und Bestands-APIs erreichten 60 % funktionale Abdeckung, mit Dokumentation und Postman-Collections, die ich mit dem Fachbereich durchgegangen bin.
- **Werkzeuge für den Betrieb:** Ich habe die Arbeit an den Modulen der Kyma-Admin-UI geleitet, damit Support-Teams Events einsehen, den Zustand der Hardware überwachen und Tenants verwalten konnten, ohne direkt auf die Datenbank zuzugreifen.
- **Abstimmung mit den Stakeholdern:** Wöchentliche Artefakte wie Architektur-Dashboards, KPI-Workshops und ein lebendes Wiki hielten Geschäftsleitung, Logistik und IT von bardusch auf demselben Stand, auch als frühe Verzögerungen bei der Hardware den Zeitplan bedrohten.

## Was ich mitgenommen habe

IoT im großen Maßstab funktioniert auf SAP BTP, wenn man Ingestion, Speicherung und Dokumentation als ein System behandelt. Weil Governance und Observability schon im ersten Release steckten, hat der Kunde eine Plattform bekommen, die er skalieren, als SaaS neu verpacken und mit gutem Gewissen an den Betrieb übergeben kann. Diese Blaupause ist seitdem mein Standardvorgehen für Datenplattformen mit hohem Volumen und hohen Compliance-Anforderungen.

## Warum das für KI zählt

Fragt man ein Modell, welche Kleidungsstücke demnächst verschwinden, antwortet es aus den Scans, die es hat. Hat ein Gateway denselben Schub zweimal geschickt, lernt das Modell von Wäsche, die es nie gab.

Deduplizierung, Replay und ein gemeinsames Vokabular wurden hier gebaut, damit Menschen einem Dashboard trauen können. Prognosen und Anomalieerkennung brauchen genau dasselbe. Wenn mir ein Unternehmen sagt, es wolle KI auf seinen operativen Daten, lasse ich mir zuerst diese Schicht zeigen.
