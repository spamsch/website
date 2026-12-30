---
title: "Trade Finance auf SAP BTP betreiben"
description: "Entwurf einer Multi-Tenant-Landschaft auf SAP BTP mit Factoring-Workflows, CI/CD-Disziplin und Disaster-Recovery-Übungen, bei denen Geldgeber und Aufsicht ruhig schlafen."
draft: false
external: false
date: 2024-06-10
order: 3
tags:
  - project
  - sap
---

Dieses Projekt digitalisiert Trade Finance für Finanzierer, Treuhänder und Unternehmen. Es ist teils Factoring-Engine, teils Treasury-Cockpit und teils Compliance-Maschine. Meine Aufgabe als Cloud Development Architect war die Architektur jeder Schicht: Approuter, Spring-Services, HANA-Schemas, Integrationswege und Betrieb. Jede Rechnung, jede Funding Note und jeder Audit Trail sollte in einer Plattform liegen, der die Beteiligten vertrauen können. Das verlangte tiefe Kenntnis der Bausteine von SAP BTP, von XSUAA und Destinations bis zum Sizing von HANA Cloud, damit der gesamte Stack auch unter Prüfungsdruck berechenbar bleibt.

## Die Umgebung, die wir gebaut haben

- **Drei BTP-Landschaften.** Ich habe getrennte Subaccounts mit eigenen Approutern, Spring-Boot-Services und HANA-Schemas eingerichtet, damit sich Upgrades nie in die Quere kamen.
- **XSUAA überall.** Ich habe rollenbasierte Scopes definiert, die REST-APIs, Finanzierungs-Workflows und Admin-Konsolen schützen und die Audit-Logs dabei überschaubar halten.
- **Anbindung an SAP S/4HANA.** Ich habe Destinations und Connectivity-Services so gebaut, dass sie die Verbindung über sichere Tunnel herstellen, ohne Zugangsdaten preiszugeben oder anfällige Middleware nach außen zu öffnen.

## Workflows mit finanzieller Disziplin

1. **Domänenmodell für das Factoring.** Ich habe FinanceDocuments modelliert, die Rechnungen, Eligibility-Prüfungen und Auszahlungsereignisse abbilden, und darauf Workflows orchestriert, die bei jedem Übergang Funktionstrennung und die Erfassung von Nachweisen erzwingen.
2. **Promotion-Pipeline.** Ich habe eine GitLab-Automatisierung aufgesetzt, die Änderungen von den Entwickler-Sandboxes → QA → Kunden-UAT → Produktion bringt, mit verpflichtenden Testnachweisen an jedem Gate.
3. **Disaster Recovery.** Ich habe den Plan für die Point-in-Time-Recovery von HANA, den Failover zwischen Cloud-Foundry-Regionen und die Human-in-the-Loop-Runbooks entworfen und in DR-Übungen auf Produktion geprobt.
4. **Vorbereitung auf den Pentest.** Ich habe OpenAPI-Spezifikationen, Zertifikatspakete und Härtungsleitfäden vorbereitet, damit unabhängige Tester ohne Überraschungen arbeiten konnten.

## Ergebnisse, die geblieben sind

- **Freigabe der Launch-Readiness** durch die Geschäftsleitung, dank der RACI-Charts, Service Desks und Incident-Playbooks, die ich ausgearbeitet habe.
- **Design-Partner mit gutem Gefühl an Bord geholt**, weil sie in der Dokumentation dieselbe Transparenz sahen, die auch Aufsichtsbehörden erwarten.
- **Eigenständiger Betrieb**, nachdem ich Dashboards, Logs und Alerting übergeben hatte, die auf seine Abläufe abgestimmt sind und nicht auf generische Cloud-Metriken.

## Fazit

Fintech für Unternehmen ist ein Vertrauensgeschäft. Ich habe die Services von SAP BTP mit disziplinierter Engineering-Praxis verbunden und eine Plattform geliefert, auf der Prüfer, Finanzierer und Entwickler ohne Reibung zusammenarbeiten können. Dieses Projekt belegt, dass Cloud-Agilität und regulierte Umgebungen einander nicht ausschließen.

## Wo KI hineinpasst und wo nicht

Das war kein KI-Projekt, aber es ist die Art System, in die Unternehmen jetzt KI einbauen wollen. Ich würde ein Modell gern eine eingehende Rechnung lesen, sie mit den Eligibility-Regeln vergleichen und eine Entscheidung vorschlagen lassen. Geld freigeben ließe ich es nicht.

Die Plattform hat schon die richtige Stelle, um diese Grenze zu ziehen. Für jeden Übergang gibt es eine Rolle, die ihn ausführen darf, und er hinterlässt einen Nachweis. Ein KI-Vorschlag wird zu einem weiteren Schritt mit einem Namen, einem Logeintrag und einer Person, die unterschreibt. Ohne diese Struktur heißt ein Modell in einem Finanzprozess, dass man einen Prüfer bittet, einer Vermutung zu trauen.
