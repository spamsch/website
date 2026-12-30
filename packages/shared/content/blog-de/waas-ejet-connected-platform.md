---
title: "eJet entwickeln: Vom Akkupack zur Multi-Tenant-IoT-Plattform"
description: "Wie ich aus dem Konzept für ein elektrisches Surfboard ein zertifiziertes, vernetztes Produkt mit Cloud-nativer Plattform gemacht habe. Hardware, Firmware, Daten und Betrieb liefen dabei im Gleichschritt."
draft: false
external: false
date: 2025-09-01
order: 4
tags:
  - project
  - architecture
---

Ein eJet-Surfboard zu bauen war kein Softwareprojekt mit etwas Hardware nebenbei. Es war ein Full-Stack-Programm: Leistungselektronik, CAN-Netzwerke, Zephyr-Firmware, LTE-Telemetrie, Vermietung und Compliance, ausgeliefert als Cloud-natives Produkt. Als Architekt habe ich das Design von Ende zu Ende verantwortet und bei Gerät, Daten und Backend selbst mitgebaut.

## Das System von Ende zu Ende entwerfen

- **Hardware-Fundament.** Ich habe gemeinsam mit SCUD ein 14S8P-Akkupack entwickelt, IP68-Gehäuse spezifiziert und die Zertifizierung nach UN38.3/IEC 62133 vom ersten Tag an eingeplant.
- **Antrieb und Regelung.** Ich habe VESC-basierte Controller abgestimmt und redundante Sicherheitszustände durchgesetzt, damit die Fahrer sicher blieben, während sie 8 kW Spaß herausholten.
- **Das Gehirn an Bord.** Ich habe das STM32H743-Mainboard mit Dual-CAN, Zigbee, LTE/GNSS und eMMC-Speicher als Zentrale für Telemetrie, OTA und Vermietung definiert.
- **Lade-Ökosystem.** Ich habe die Ladestationen für mehrere Packs entworfen, mit Lastabwurf, Telemetrie und wartbaren Modulen, damit der Flottenbetrieb verlässlich wachsen konnte.

## Die SaaS-IoT-Architektur im Überblick

- **Von Grund auf Multi-Tenant.** Tenants (Händler, Mietflotten, Partner) sind auf Daten- und Zugriffsebene voneinander getrennt, mit Tenant-bezogener Autorisierung, Quotas und Verbrauchsmessung. Damit ist die Plattform vom ersten Tag an SaaS-fähig.
- **Microservices und APIs.** Containerisierte FastAPI-Services stellen die Domänen Flotte, Telemetrie, Vermietung und OTA bereit. Background-Worker übernehmen Ingestion, Regeln und Geofences, ohne den Nutzerverkehr zu blockieren.
- **Kommunikation vom Edge in die Cloud.** Die Geräte werden sicher provisioniert und senden ihre Telemetrie über Mobilfunk (MQTT) in skalierte RabbitMQ-Cluster. Die Plattform kommt mit fehlender oder lückenhafter Netzabdeckung zurecht, puffert dauerhaft und unterstützt sichere, gestufte und signierte OTA-Rollouts.
- **Streaming-Datenpipeline.** Ein Event-Backbone führt Fahrmetriken, Health Checks und Alarme in Zeitreihenspeicher und Langzeitarchive zusammen. Daraus speisen sich Echtzeit-Dashboards und historische Auswertungen.
- **Observability zuerst.** Traces, Metriken und Logs mit SLOs und Alerting über Ingestion, APIs und OTA-Pipelines hinweg, damit Probleme auffallen, bevor Fahrer oder Partner sie spüren.
- **Sicherheit und Integrität.** Geräteidentität per mTLS, verschlüsselter Transport, IAM nach dem Least-Privilege-Prinzip, Audit Trails, signierte OTA-Updates und Rotation der Geräteschlüssel. Industrielle Sicherheit und Datenintegrität sind nicht verhandelbar.
- **Infrastructure as Code und CI/CD.** Deklarative Umgebungen, reproduzierbare Releases, Blue/Green-Rollouts und automatisierte Smoke-Tests, standardisiert für AWS, mit Managed Services dort, wo sie die Zuverlässigkeit erhöhen.

## Der Plattform-Stack

- **Backend:** Python (FastAPI) auf AWS.
- **Geräte-Eingang:** RabbitMQ mit MQTT für das Sensor-Streaming.
- **Mobile Apps:** AWS Amplify für Authentifizierung, Hosting und Auslieferung.
- **Benachrichtigungen:** Amazon SNS für Mobil- und E-Mail-Nachrichten.
- **Trigger:** AWS Lambda für Regeln und Workflow-Orchestrierung.
- **Infrastruktur und Auslieferung:** IaC mit automatisiertem CI/CD, Blue/Green-Rollouts und gestuften OTA-Updates.

## Software, Firmware und Cloud im Takt

1. **Zephyr RTOS auf dem Board**, damit die von mir spezifizierte Firmware deterministische Regelschleifen, CAN-Orchestrierung und PPP-basierte LTE-Anbindung an die Cloud-Dienste lieferte.
2. **Telemetrie-Pipeline**, deren Architektur von mir stammt: Sie streamt Fahrdaten, Geofences und Health Checks ins Cloud-Backend, wo Mieter, Partner und Support-Teams Einblicke in Echtzeit bekommen.
3. **Zustandsautomaten für die Vermietung.** Ich habe jeden Ablauf entworfen (OFF → STANDBY → READY → ACTIVE → FAULT), damit App und Service-Workflows synchron blieben.
4. **Betriebs-Cockpit** mit Umsatzverfolgung, Flottenzustand und Alerting, das ich nach echtem Händler-Feedback gestaltet habe und nicht nur nach Vermutungen.
5. **Zuverlässigkeit und Skalierung** durch Container-Orchestrierung auf AWS, RabbitMQ-Clustering, horizontale Skalierung auf kritischen Pfaden und Backpressure-Steuerung bei der Ingestion, damit Edge-Geräte nie ins Stocken geraten.
6. **Trigger und Benachrichtigungen** mit Lambda-gesteuerten Regeln und SNS-Fan-out für Alarme, Kundenkommunikation und Workflow-Automatisierung.

## Wo ich selbst Hand angelegt habe

- Datenmodelle für Gerät und Cloud, Telemetrie-Schemas und OTA-Manifeste entworfen; die zentrale Ingestion und Tenant-bezogene APIs implementiert.
- CI/CD, die Promotion zwischen Umgebungen und Infrastruktur-Blueprints aufgesetzt, damit neue Regionen und Tenants verlässlich in Betrieb gehen konnten; die mobilen Apps über Amplify ausgeliefert.
- Mit Produkt und Betrieb zusammengearbeitet, um Feedback aus dem Feld in Änderungen an Regel-Engines, Dashboards und Serviceabläufen zu übersetzen.

## Führung jenseits des Engineerings

- 4 Millionen Euro eingeworben, indem ich Investoren durch eine glaubwürdige Roadmap geführt habe, die Prototyp-Meilensteine, Zertifizierungsrisiko und Fertigungsreife ins Gleichgewicht brachte.
- Internationale Partner koordiniert, um Inkremente zu liefern, ohne die Integrationspunkte aus dem Blick zu verlieren.
- Compliance vom ersten Schaltplan an mitgedacht, über Maschinen, LVD, EMV, RED, Batterieverordnung 2023/1542 und RoHS hinweg, damit der Markteintritt kein nachträglicher Einfall ist.

## Warum das zählt

Dieses Projekt hat gezeigt, dass Hardware und Cloud keine getrennten Silos sein müssen. Wer Telemetrie, Vermietung, Laden und Compliance als ein Produkt behandelt, kann schnell vorankommen, ohne bei der Sicherheit zu pokern oder regulatorisch von vorn anfangen zu müssen. Das Vorgehen bei eJet ist dasselbe, das ich auf IoT-Plattformen auf SaaS-Niveau anwende: sicher in der Grundeinstellung, beobachtbar, Multi-Tenant und bereit für den Produktivbetrieb im großen Maßstab.

## Was so eine Maschine über KI lehrt

Ein Board, das 8 kW zieht, während ein Mensch darauf steht, macht einen genau in der Frage, wer was entscheiden darf. Der Mietablauf und die Sicherheitszustände sind explizite Zustandsautomaten, und um ein FAULT herum wird nicht improvisiert.

So würde ich KI in jedes physische Produkt einbauen. Ein Modell darf die Telemetrie lesen und vorschlagen, dass ein Akkupack zum Service muss. Die Entscheidung, den Strom abzuschalten, bleibt in Code, der sich jedes Mal gleich verhält. Die Telemetrie-Pipeline gibt dem Modell etwas, woraus es lernen kann, und der Zustandsautomat begrenzt, was es damit anstellen kann.
