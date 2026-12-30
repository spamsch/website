---
title: "WTA Baseline modernisieren, ohne ein Turnier zu verpassen"
description: "ICAD abgelöst durch containerisierte .NET-Services, Vue-Oberflächen und Analytics auf Azure, während Ranglisten, Preisgeld und der Spielerinnenbetrieb weiterliefen."
draft: false
external: false
date: 2024-04-12
order: 5
tags:
  - project
---

Baseline ist das Herzstück der WTA-Tour. Meldelisten, Preisgeld, Ranglisten und die Betreuung der Spielerinnen hängen daran. Als ich den Auftrag bekam, das jahrzehntealte ICAD-System abzulösen, durfte das nicht schiefgehen: Die Spielerinnen erwarten nach wie vor jeden Montagmorgen ihre Ranglisten. Ich habe die Architektur jeder Komponente verantwortet, die wir angefasst haben, von den Containern, die wir ausgeliefert haben, bis zu den Analytics-Pipelines, die die Aufsichtsstellen versorgten.

## Damit die Tour weiterläuft

- **Keine Toleranz für Ausfälle.** Turniere, Aufsichtsstellen und Sender sind auf aktuelle Daten angewiesen. Wir haben die Migrationswellen um die Wettkampfkalender herum geplant und für jede Umstellung eines Service eine Rückfalllösung bereitgestellt.
- **Hybride Datenwelt.** Sybase blieb das führende System; Azure SQL übernahm Analytics und moderne Funktionen. Wir haben Konnektoren und Caching-Schichten gebaut, die beiden Welten gerecht wurden.
- **Stakeholder jenseits der Technik.** Operations, KPMG und ITF hatten alle etwas zu verlieren. Roadmaps, Risikolisten und Kommunikationspakete haben aus der Architektur ein gemeinsames Gespräch gemacht.

## Die Architektur in der Praxis

1. **Modulare Services auf Kubernetes.** Ich habe die .NET-Core-Domänen Turniere, Finanzen und Spielerinnen-Services containerisiert und ihre Schnittstellenverträge definiert, damit die Teams unabhängig voneinander iterieren konnten und trotzdem in eine einheitliche Azure-Umgebung deployten.

2. **Datenorchestrierung mit Leitplanken.** Ich habe ODBC/Dapper-Brücken entworfen, die aus Sybase lesen, Validierungsservices gebaut, die Deltas abgleichen, und Azure-SQL-Views kuratiert, die Power BI versorgen, ohne dass die Eigenheiten des Altsystems überall durchsickern.

3. **Mehr Sicherheit gleich mit eingebaut.** Ich habe den Rollout von Azure AD SSO geleitet, den Zuschnitt der APIs festgelegt und gezielte Nachbesserungen vorangetrieben (darunter das OMIGOD-Review), damit die neue Plattform mit ICAD nicht nur gleichzieht, sondern es an Widerstandsfähigkeit übertrifft.

4. **Reporting-Fundament vom ersten Tag an.** Ich habe kuratierte Aggregate, einen Masquerading-Exporter und automatisierte CSV-Pipelines geliefert, damit die Wochenberichte und die Meldungen an die Aufsichtsstellen weiterliefen.

## Was in der Umsetzung zählte

- **Meldelisten und Ranglisten automatisiert**, mit parametrisierten Regeln, die ich entwickelt habe. Operations konnte sich so auf Sonderfälle konzentrieren statt auf Spreadsheets.
- **Werkzeuge für die Spielerinnenentwicklung neu gebaut**, nachdem ich alte PowerBuilder-Masken per Reverse Engineering erschlossen hatte. Trainer und Analysten bekamen damit ein reichhaltigeres Werkzeug.
- **ITF-Importe wieder in Gang gebracht**, durch geduldige Arbeit mit den Stakeholdern. Manchmal gingen Diplomatie und nächtliche SQL-Korrekturen von mir Hand in Hand.
- **Sichtbarkeit für die Führung.** Ich habe Backlog-Burn-downs in Zusicherungen auf Tour-Ebene übersetzt und so in einer heiklen Übergangsphase Vertrauen aufgebaut.

## Was sich weiterzugeben lohnt

Geschäftskritische Systeme abzulösen ist ebenso sehr eine Frage der Governance wie des Codes. Mit containerisierten Services und beharrlicher Kommunikation habe ich eine moderne Plattform von Anfang bis Ende geliefert, ohne eine einzige Turnierfrist zu verpassen. Heute ist Baseline ein Fundament, das die WTA weiterentwickeln kann, statt einer Altlast, um die sie auf Zehenspitzen herumgeht.

## Wissen, wo KI nicht hingehört

Ranglisten sind Regeln. Bekommt das System zweimal dieselben Ergebnisse, muss es zweimal dieselbe Liste liefern, denn davon hängt der Platz einer Spielerin im nächsten Turnier ab. Von dieser Berechnung würde ich ein Sprachmodell weit fernhalten.

Drumherum ist viel Platz: eine Veränderung in der Rangliste in einfachen Worten erklären, den einen merkwürdigen Datensatz in einem Abgleich finden, die Antwort auf die Frage einer Spielerin entwerfen. Diese beiden Arten von Arbeit auseinanderzuhalten ist die Hälfte dessen, was ein Architekt in einem KI-Projekt tut. Die andere Hälfte ist das, was wir hier getan haben: Daten aus Jahrzehnten in einem Zustand aus einem alten System herauszuholen, auf den man sich verlassen kann.
