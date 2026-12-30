---
title: "SAP Sailing Analytics: Unsichtbare Rennen als datengetriebenes Spektakel"
description: "Wie ich die Sailing-Analytics-Plattform von SAP entwickelt habe, damit Fans, Sender und Crews sehen konnten, wie sich die Taktik in Echtzeit entfaltet."
draft: false
external: false
date: 2023-07-22
order: 9
tags:
  - project
---

Segeln ist vom Ufer aus notorisch schwer zu verfolgen. Als SAP eine Partnerschaft mit der Extreme Sailing Series einging, mussten wir Manöver im Sekundenbruchteil und unsichtbare Winddreher für alle sichtbar machen. Ich habe die Architektur von SAP Sailing Analytics entworfen, vom ersten Kieler-Woche-Prototyp bis zu Deployments in olympischer Größenordnung, damit Telemetrie, Storytelling und Betrieb zusammenspielen.

## Die Plattform bauen

- **Cloud-first und bereit für jedes Event.** Ich habe eine geografisch verteilte AWS-Infrastruktur mit ALBs, WAF, Route53 und automatisierten AMIs entworfen, damit wir für jede Regatta an jedem Ort Replicas hochfahren und in Minuten wieder laufen konnten, wenn das Wetter oder die Hardware Ärger machte.
- **Domänengetriebene Services.** Wir sind von fragilen Python-Skripten auf eine Architektur aus Java/OSGi und GWT umgestiegen, die wiederverwendbare Services, automatisierte Builds und eine umfassende Testabdeckung bietet. Das ist entscheidend, wenn man mitten in der Saison Upgrades einspielt.
- **Echtzeit-Pipelines.** Garmin-, TracTrac- und Bravo-Sensoren streamen in eventgetriebene Pipelines (Lambda, S3, Redis), die ich orchestriert habe. Sie filtern GPS-Fixes, Foiling-Daten und Windschätzungen, reichern sie an und verteilen sie, ohne unter der Last einer TV-Übertragung in die Knie zu gehen.

## Das Rennen zum Leben erwecken

Rohe Telemetrie besteht nur aus Zahlen, solange man ihr keinen Kontext gibt. Ich habe das Domänenmodell und die Caching-Strategie mitgestaltet, damit Duelle Boot gegen Boot, Tonnenrundungen und taktische Verschiebungen sofort auf mobilen Dashboards, in TV-Grafiken und in Coach-Tools auftauchen. Fans sehen, warum ein Boot früh gewendet hat; Crews werten zwischen den Rennen die Foil-Stabilität aus; Kommentatoren haben datengestützte Geschichten statt Vermutungen.

## Führen vor Ort

Mehrere Saisons lang war ich vor Ort, bei Renncrews, Sponsoring-Verantwortlichen von SAP und Broadcast-Partnern. Ich habe Services während laufender Heats gepatcht, lokale Operatoren angeleitet und Verbesserungen in die Roadmap der Plattform zurückgespielt. Die Automatisierungsvision für unseren Cloud-Orchestrator habe ich mitentwickelt, sodass Replica Sets, geshardete Mongo-Cluster und Blue/Green-Upgrades zu Aufgaben auf Knopfdruck wurden.

## Ergebnisse, die zählen

- Die Plattform skaliert von einzelnen Regatten bis zu weltweiten Touren und olympischen Showcases, ohne bei Ausfallsicherheit oder Kostenkontrolle Abstriche zu machen.
- Fans bleiben dabei, weil sie endlich die Entscheidungen auf dem Wasser verstehen und nicht nur die Reihenfolge im Ziel.
- Segler und Trainer ziehen Erkenntnisse für den Wettkampf aus Telemetrie, die früher in der Gischt verschwand.

Segeln mag unberechenbar sein, Ihre Datenpipeline muss es nicht sein. Mit disziplinierter Architektur und einem Gespür für das Geschehen auf dem Wasser habe ich SAP geholfen, aus einem Nischen-Zuschauersport ein datengetriebenes Erlebnis zu machen, das das Publikum fesselt.

## Was ich daraus über KI gelernt habe

Ein GPS-Fix sagt, wo ein Boot ist. Um zu sagen, dass das Boot gerade einen klugen Zug gemacht hat, braucht es ein Modell von Wind, Kurs und Regeln. Wegen dieses zweiten Teils war das Domänenmodell hier so wichtig, und deshalb habe ich mehrere Saisons vor Ort bei den Renncrews verbracht.

KI-Projekte stolpern über dieselbe Lücke. Die Daten sind da, das Modell ist leistungsfähig, und niemand hat aufgeschrieben, was die Fachleute wissen. Nach diesen Leuten suche ich früh.
