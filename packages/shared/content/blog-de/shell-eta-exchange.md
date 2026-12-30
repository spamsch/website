---
title: "Architektur für Shells ETA Exchange: E-Mail-Verarbeitung, der der Schiffsbetrieb vertrauen kann"
description: "Wie ich aus einem Proof of Concept, der Reisezeitstempel aus den E-Mails von Kapitänen ausliest, eine Roadmap für eine sichere Plattform gemacht habe, auf der der Mensch führt und die Maschine unterstützt."
draft: false
external: false
date: 2024-01-28
order: 1
tags:
  - project
  - ai/ml
---

Shell Shipping & Maritime wollte von mir den Nachweis, ob ETA Exchange in der Praxis funktionieren kann. ETA Exchange ist eine Pipeline aus E-Mail-Aufnahme und NLP für die Zeitstempel von Schiffsreisen. Ich habe Architektur, Sicherheitskonzept und ML-Stack verantwortet. Sie haben den Proof of Concept glaubwürdig gemacht und Shell einen Weg in die Produktion eröffnet.

## Der Entwurf der Plattform

- **Getrennte Aufnahme.** Ich habe ein Private-Cloud-Setup mit Ingress, abgetrenntem Mailabruf, VPN-gestützter Identität und redundantem SQL-Speicher entworfen, damit die E-Mails der Kapitäne vom ersten Tag an regelkonform blieben.
- **Kombinierbare Dienste.** Mailabruf, NLP-Parsing und Berichtsanalyse liefen als eigenständige Microservices hinter einem API-Gateway. Die Betreiber bekamen damit eine klare Control Plane, künftige Abnehmer eine stabile REST-Schnittstelle.
- **Vom Menschen geführter, maschinell unterstützter Ablauf.** Ich habe festgeschrieben, wie Analysten extrahierte Zeitstempel freigeben oder korrigieren, und ihre Korrekturen als Feedback für die Modelle erfasst.
- **Observability** war mit Prometheus und Grafana von Anfang an eingebaut, damit wir die Betriebstauglichkeit belegen konnten, bevor wir die Nutzung ausweiteten.

## Die Modelle brauchbar machen

Parsing allein mit Regeln brach zusammen, sobald wir sahen, wie unterschiedlich Noon Reports tatsächlich sind. Ich habe den PoC deshalb auf eine kombinierte Engine aus Machine Learning und Regeln umgestellt. Ich habe die Datensätze kuratiert, die Unterstützung durch Spezialisten koordiniert und Iterationen geliefert, die im Benchmark über AAMIRA, AL NUAMAN, AL KHATTIYA und weitere Schiffe hinweg gut abschnitten.

## Die Projektführung

Ich habe das funktionsübergreifende Team aus Backend-Entwicklern, Data Scientists und Partnern wie PortXchange koordiniert und blieb dabei das technische Gesicht für Shell. Wöchentliche Demos legten offen, wie viel der Parser abdeckte, Governance-Unterlagen hielten die Risiken sichtbar, und in Rollout-Workshops verständigten sich die Beteiligten aus dem kaufmännischen Bereich, dem Frachtgeschäft und dem Digitalbereich darauf, was der Produktivbetrieb erfordern würde.

## Ergebnisse

- Nachgewiesen, dass der Extraktions-Stack aus unstrukturierten E-Mail-Inhalten genaue ETA/ETD-Zeitstempel liefern kann.
- Den Weg dokumentiert, von Desirability-Tests über einen vom Menschen geführten Start bis schließlich zu einem von der Maschine geführten Betrieb.
- Den Architektur-Blueprint geliefert, den Shell braucht, um aus ETA Exchange einen marktreifen Dienst zu machen, ohne raten zu müssen, wo die Risiken stecken.

Der Schiffsbetrieb lebt von Vertrauen. Mit disziplinierter Architektur und Human-in-the-Loop-Sicherungen habe ich Shell gezeigt, wie sich die Auswertung von Zeitstempeln automatisieren lässt, ohne bei Datenqualität oder Compliance zu pokern.

## Was ich jedem sagen würde, der ein KI-Projekt beginnt

Fangen Sie mit den unordentlichen Eingaben an. Die Noon Reports, an denen unsere Parsing-Regeln zerbrachen, haben uns zum Machine Learning gebracht, und keine Folie über Modelle hätte uns das verraten.

Entscheiden Sie dann, wer die Antwort prüft, bevor Sie entscheiden, welches Modell sie gibt. Die Analysten gehören hier zum Entwurf: Sie geben frei, sie korrigieren, und ihre Korrekturen werden als Feedback erfasst. Würde ich das heute mit einem großen Sprachmodell beginnen, würde ich den Parser austauschen und diesen Teil genau so lassen, wie er ist.
