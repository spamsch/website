---
title: "Clean Core im Realitätscheck: Warum es in großen SAP-Landschaften schwer ist"
description: "Die Lücke zwischen SAPs Clean-Core-Versprechen und der unordentlichen Wirklichkeit von Brownfield-Systemen in Unternehmen mit Jahrzehnten an Eigenentwicklungen, und wie BTP hilft, sie zu schließen."
draft: false
external: false
date: 2025-10-02
order: 3
tags:
  - musing
  - sap
  - enterprise-architecture
---

Wenn SAP **Clean Core** beschreibt, entsteht das Bild einer Zukunft: minimale Modifikationen am Kernel, Side-by-Side-Erweiterungen und Upgrades, die „einfach funktionieren“. Die Richtung stimmt. In großen Brownfield-Umgebungen spielt die Wirklichkeit aber selten mit. Ich habe jahrelang Architekturen auf SAP BTP, HANA und angebundenen Diensten entworfen und sehe Clean Core weniger als Programm für Code-Hygiene und mehr als **Herausforderung der Integrationsarchitektur**. Dies ist ein Realitätscheck und ein pragmatischer Blick darauf, wie man Clean Core mit BTP in der Praxis erreichbar macht.

## Mein Blickwinkel: erst Erfahrung, dann Theorie

Bevor „Clean Core“ als Strategie ein Etikett bekam, habe ich als Architekt dasselbe Prinzip schon erfolgreich angewendet: den ERP-Kern isolieren, die Orchestrierung auslagern und über klare Verträge integrieren. In frühen Zeiten waren RFCs, DIAG und Dynpro die beste Wahl. Heute sieht es so aus: Der Kern verarbeitet Transaktionen; BTP und seine Dienste übernehmen Intelligenz, Koordination und die Interaktion mit den Nutzern. Diese Trennung funktioniert, aber nur, wenn die Grenzen ausdrücklich festgelegt sind und gesteuert werden.

Als SAP die **vier Level der Erweiterbarkeit (A–D)** einführte, hat es formalisiert, was viele Architekten informell längst taten: den ERP-Kern als stabilen Nukleus behandeln, um den herum unterschiedliche Grade zulässiger Kopplung liegen. Für jemanden, der aus der BTP-Architektur kommt, knüpft diese Klassifikation endlich an reales Deployment-Design an.

## SAPs vier Level: ein feiner abgestufter Clean Core

| Level | Beschreibung | Anwendungsfälle / Risiko |
|-------|--------------|------------------|
| **A** | Die sauberste Form: ABAP Cloud im Kern oder Side-by-Side auf BTP über freigegebene APIs, Events oder OData-Services | Ideal für Erweiterungen, Analytics oder Automatisierung, ohne den Kernel anzufassen |
| **B** | Klassisches ABAP mit offiziell freigegebenen APIs, BAdIs oder Framework-Exits | Übergangszone, in der der Kern noch Logik beherbergt, innerhalb von Leitplanken |
| **C** | Bezieht interne oder nicht freigegebene Objekte ein, gekapselt oder mit Vorsicht nachverfolgt | Nötig, wenn es keine öffentliche Schnittstelle gibt; rigoros dokumentieren und überwachen |
| **D** | Nicht konform: Modifikationen oder implizite Erweiterungen | Sollte beseitigt oder per Sandbox aus upgradekritischen Pfaden herausgehalten werden |

## Warum Unternehmen sich mit Clean Core schwertun

### 1. Tiefe Verflechtung mit Altlasten
Eigene Logik ist mit Standardprozessen verwoben. Sie sicher zu entflechten ist teuer und kann bestehendes Geschäftsverhalten gefährden.

### 2. Fehlende oder nicht freigegebene Erweiterungspunkte
Viele klassische SAP-Module bieten noch immer keine Events oder APIs an. Ohne sie ist der einzige saubere Ausweg Replikation oder Abstraktion.

### 3. Governance-Aufwand
Clean Core ist nicht nur eine Programmierregel, sondern eine Prozessdisziplin. Sie verlangt Code-Reviews, ATC-Prüfungen, Change Control und Dokumentation.

### 4. Latenz und Datenintegrität
Wer Berechnungen in externe Systeme auslagert, handelt sich Latenz und möglichen Daten-Drift ein. BTP kann das abmildern, aber nur, wenn Sie Sync-Muster und Event-Pipelines richtig entwerfen.

### 5. Migration und Trägheit
Alte Eigenentwicklungen zu prüfen, zu refaktorieren und zu ersetzen kostet Zeit, Budget und Zustimmung. Ohne Einigkeit auf der Führungsebene stockt der Fortschritt.

### 6. Misstrauen in der Organisation
Manche Stakeholder deuten Clean Core als SAPs Weg, die Kontrolle zu zentralisieren. Die Wahrheit ist einfacher: Es ist eine technische Notwendigkeit für Continuous Delivery in hybriden Landschaften.

## Wo BTP zum Wegbereiter wird

### 1. Saubere Erweiterungsschicht
BTP ist die **Landezone für Erweiterungslogik**, die nicht in S/4HANA gehört. CAP (Cloud Application Programming Model) oder Kyma-Workloads bieten verwaltete Laufzeitumgebungen für Microservices, die freigegebene SAP-APIs konsumieren und bereitstellen.

- **CAP für strukturierte Erweiterungen:** Service-Schichten um freigegebene APIs, OData oder CDS-Views bauen.
- **SAP Build und UI5:** Anpassungen der User Experience aus dem ERP-Stack herausverlagern.
- **Event Mesh und Integration Suite:** synchrone Aufrufe des Kerns in asynchrone Prozesse entkoppeln und so die Upgrade-Stabilität schützen.

### 2. Datenhaltung und Analytics
HANA Cloud auf BTP kann als **Datenschicht für Erweiterungen** dienen. Dort liegen analytische Replikate, Voraggregationen oder systemübergreifende Joins, ohne das transaktionale Schema zu verschmutzen.

- Relevante Business-Objekte per Change Data Capture (CDC) oder ODP spiegeln.
- Virtuelle Tabellen oder föderierte Abfragen für rein lesende Auswertungen anlegen.
- Schwere Berechnungen (Aggregation, Forecasting, Scoring) aus dem Speicher des ERP heraushalten.

Das nimmt Performance- und Innovationsdruck vom Kern, und die Daten bleiben mit niedriger Latenz zugänglich.

### 3. Integrations-Governance
SAP Integration Suite bildet zusammen mit API Management einen **richtliniengesteuerten Perimeter** für Clean Core. Sie können festlegen:

- Welche APIs für die externe Nutzung freigegeben sind.
- Wer sie konsumieren darf und wie sie versioniert werden.
- Wie Abwärtskompatibilität und Änderungsverfolgung durchgesetzt werden.

Das ist Clean Core auf Architekturebene, keine Reinheit auf Code-Ebene. Es ist aber genauso entscheidend.

### 4. Kontinuierliche Compliance
Mit CI/CD auf BTP (über Cloud Transport Management oder GitLab-Pipelines) lassen sich statische Analyse und ATC-Scans für alle ABAP-Cloud- oder CAP-Services vor dem Transport automatisieren. So wird die Einhaltung der Clean-Core-Regeln zur Build-Zeit sichergestellt und nicht erst nach dem Deployment.

### 5. Strategie der schrittweisen Auslagerung
Nutzen Sie BTP, um **den Druck schrittweise vom Kern zu nehmen**:

- Beginnen Sie mit risikoarmen Modulen wie Reporting, Analytics oder Workflow-Automatisierung.
- Lagern Sie Schritt für Schritt aus: Preislogik → Dokumentenerzeugung → Genehmigungsabläufe → eigene UI-Komponenten.
- Behalten Sie die transaktionale Integrität in S/4 und verlagern Sie Orchestrierung und Intelligenz nach BTP.

Mit der Zeit wird BTP zu Ihrem Erweiterungsperimeter: der Zone, in der neue Innovation entsteht, ohne den ERP-Kernel anzufassen.

## Ein pragmatisches Playbook

### Erst messen
Inventarisieren Sie die Eigenentwicklungen mit der Custom Code Migration App oder dem Readiness Check. Klassifizieren Sie nach Kopplung, Geschäftswert und Schwierigkeit der Migration. Ordnen Sie alles den Leveln A–D zu.

### Gezieltes Refactoring
- Modulare Logik nach außen schieben, zu CAP, Integration Suite oder Functions.
- Performancekritische Routinen über freigegebene APIs in ABAP Cloud behalten.
- Für nicht freigegebene Interna eine Fassade verwenden und sie als verwaltete Schuld behandeln.

### Leitplanken durchsetzen
Richten Sie ATC mit eigenen Regeln ein, die interne Aufrufe erkennen. Führen Sie ein Erweiterungsregister, das für jedes Artefakt das Level (A–D), den fachlichen Verantwortlichen und den Lifecycle-Plan festhält.

### Kontinuierliche Bereinigung
Bewerten Sie nach jedem Upgrade-Zyklus neu. Heben Sie Artefakte auf Level C/D nach oben, wo es möglich ist. Nehmen Sie die Clean-Core-Compliance in die Change Advisory Boards auf.

### Kompromisse akzeptieren
Clean Core ist nicht binär. Es ist iterativer Schuldenabbau. Es geht nicht um null Eigenentwicklungen, sondern um **kontrollierte, beobachtbare und upgradestabile eigene Logik**.

## Die eigentliche Architekturlektion

Clean Core ist keine Einschränkung; es ist ein **Betriebsmodell für Weiterentwicklung**.  
BTP macht diese Weiterentwicklung tragfähig, wenn es als Integrations- und Innovationsschicht genutzt wird. Es bietet die Elastizität, die Werkzeuge und die Entkopplung, für die der ERP-Kern nie ausgelegt war.

Behandeln Sie Clean Core als Weg, auf dem der ERP-Kernel schlanker und BTP reicher wird und die Beweglichkeit des Unternehmens durch Separation of Concerns wächst. Das Ergebnis ist nicht nur technische Sauberkeit. Es ist betriebliche Widerstandsfähigkeit und architektonische Freiheit.

## Aus der Praxis: Clean Core im Einsatz

Es folgen konkrete Momentaufnahmen aus Projekten, in denen ich SAP-Lösungen entworfen und Clean Core von der Folie in den Betrieb gebracht habe. Einige sind leicht anonymisiert; eine ist zusammengesetzt, um typische Entscheidungen zu zeigen.

### Trade Finance auf BTP (real)

- Kontext: Mandantenfähige BTP-Plattform für Factoring- und Treasury-Workflows. Ich war für die Landschaft verantwortlich: XSUAA-Rollen/-Scopes, Approuter, Spring-Services und HANA-Cloud-Schemata. Die Anbindung an S/4HANA lief über Destinations und Principal Propagation.
- Clean-Core-Haltung: Die gesamte Workflow-Orchestrierung lag in CAP/Spring (Level A). Die S/4-Anbindung beschränkte sich auf freigegebene APIs und Events für Buchungen, Geschäftspartner und Anhänge (Level A/B). Keine Kernel-Modifikationen.
- Was es schwer machte: In alten Tabellenkalkulationen steckten die Zulässigkeitsregeln. Der Fachbereich wollte „dasselbe Verhalten“. Wir haben die Regeln in explizite Services und versionierte Verträge übersetzt und sie vor dem Cutover im Shadow-Modus laufen lassen.
- Was funktionierte: API Management als Perimeter und CTMS/GitLab-Pipelines, die bei jeder Promotion Nachweise erzwangen. Upgrades wurden Routine, weil die Berührungsfläche mit dem Kern klein blieb.
- Ergebnis: Wir haben ausgeliefert, ohne den Kernel anzufassen, haben unabhängige Penetrationstests bestanden und die Prüfer mit deterministischen Runbooks und Proben der Point-in-Time-Recovery zufriedengestellt.

### RFID-Wäscherei mit 60 Mio. Events pro Woche (real)

- Kontext: Industrieller IoT-Workload auf BTP Kyma. NATS-Queues nahmen RFID-Scans auf; heiße Daten lagen in HANA Cloud, warme in SAP IQ. Für einige Stammdaten blieb das Alt-ERP das führende System.
- Clean-Core-Haltung: Die ERP-Integrationen nutzten REST-Semantik unter Governance; keine direkten Schreibzugriffe auf Tabellen. Orchestrierung, Deduplizierung, Replay und Analytics lagen außerhalb des Kerns (Level A). Wo das Proxy-System proprietäre Payloads sprach, haben wir ein kanonisches Vokabular und Adapter eingesetzt.
- Was es schwer machte: Heterogene Stammdaten und stoßweise Datenaufnahme von den Gateways. „Clevere Logik“ ins ERP zu schieben wäre verlockend gewesen, aber falsch für Upgrades und Skalierung.
- Was funktionierte: Event-first-Design, gestufte Speicherung und ein stabiler Vertrag, den mobile Apps, Kundenportale und ERP teilten. Wir konnten Funktionen weiterentwickeln, ohne ERP-Interna neu zu verhandeln.

### Strangler für Preisfindung und Genehmigungen (zusammengesetzt)

- Kontext: Brownfield-S/4 mit Jahrzehnten an Z-Preisfindung, PDF-Erzeugung und Genehmigungs-Exits.
- Clean-Core-Schritt: Preisanpassungen und Genehmigungen in CAP-Services auf BTP ausgelagert (Level A); einen kleinen ABAP-Cloud-Wrapper behalten, der Business Events abonniert und Entscheidungen über freigegebene APIs zurückmeldet (Level A/B).
- Verwaltete Schuld: Ein Sonderfall verlangte einen nicht freigegebenen Lesezugriff für die Chargenfindung. Wir haben ihn hinter einer Fassade gekapselt, die Nutzung protokolliert und ein Ziel für die Bereinigung gesetzt (Level C, als vorübergehend behandelt).
- Ergebnis: Dokumentenerstellung, Genehmigungen und die Logik für „Sonderpreise“ sind aus den Upgrade-Pfaden herausgewandert. Beim S/4-Upgrade blieben der ABAP-Wrapper und die CAP-Verträge stabil.

## Muster, die mich von Level D fernhalten

- Events an den Nahtstellen: Events und idempotente Consumer tiefen synchronen Aufrufen über die Kerngrenze hinweg vorziehen.
- Fassade vor allen Interna: Wenn Sie nicht freigegebene Objekte anfassen müssen, kapseln Sie sie, versehen Sie sie mit Tags (Owner, Risiko, Plan zur Entfernung) und überwachen Sie sie zur Laufzeit.
- Shadow vor Cutover: Ausgelagerte Logik im reinen Beobachtungsmodus laufen lassen, um Vertrauen aufzubauen, ohne den Geschäftsablauf zu gefährden.
- Register für Erweiterungen: Ein Inventar der Artefakte auf Level A–D mit Verantwortlichen, SLAs und Audit-Notizen führen; nach jedem Release überprüfen.
- API-Perimeter zuerst: API Management früh vor S/4- und BTP-Services setzen; wie Sie heute bereitstellen und versionieren, bestimmt Ihre Upgrade-Schmerzen von morgen.

## Anti-Patterns, die ich vermeide

- Die „kleine Änderung im Kern“, die es schneller machen soll und zu einer dauerhaften Abhängigkeit auf Level D wird.
- Ins ERP eingebettete UI für Workflows, die in BTP-Apps gehören.
- Punktuelle RFCs, die die Governance umgehen, statt Destinations und freigegebene Schnittstellen zu nutzen.
- Analytische Joins im transaktionalen Schema, wenn HANA Cloud oder Föderation besser passt.

## Ein letzter Realitätscheck

Clean Core führt man nicht per Dekret ein. Man verdient es sich, Release für Release. In den Projekten oben bestand der Gewinn nicht in null Eigenentwicklungen. Er bestand darin, die Absicht zu verlagern: Transaktionen in S/4, Orchestrierung und Intelligenz auf BTP, mit klaren Verträgen dazwischen. Das ist die Fassung von Clean Core, die Audits, Upgrades und Wachstum übersteht.
