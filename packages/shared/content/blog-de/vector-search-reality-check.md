---
title: "Vektorsuche im Realitätscheck: Warum Ihr RAG-System nicht findet, was Sie glauben"
description: "Die unbequeme Wahrheit über Vektordatenbanken und darüber, was tatsächlich passiert, wenn man Millionen hochdimensionaler Embeddings durchsucht."
draft: false
external: false
date: 2025-06-30
order: 1
tags:
  - musing
  - ai/ml
  - rag
---

Ich habe mehrere RAG-Systeme in Produktion gebracht und dabei gelernt, dass Vektordatenbanken selten so arbeiten, wie die meisten Entwickler annehmen. Hier steht, was unter der Haube tatsächlich passiert und warum das für Ihre KI-Anwendungen zählt.

## Die brutale Mathematik

Wer Millionen von Embeddings durchsucht, zahlt für eine Brute-Force-Ähnlichkeitssuche viel Rechenzeit. Ein linearer Scan schon über bescheidene Vektorsammlungen (100k+ Dokumente) treibt die Antwortzeiten weit über das Latenzbudget interaktiver Anwendungen hinaus, sofern er nicht stark optimiert oder GPU-beschleunigt ist.

Das tiefere Problem ist aber nicht nur die Rechenleistung. Es ist die Geometrie.

In hochdimensionalen Räumen konzentrieren sich die Abstände: Mit wachsender Dimensionalität schrumpft der Unterschied zwischen dem nächsten und dem fernsten Nachbarn. Dieses Phänomen (der „Fluch der Dimensionalität“) macht naive Vorstellungen von „Nähe“ weniger trennscharf. In einem 1536-dimensionalen Embedding-Raum ist der absolut nächste Nachbar womöglich nicht nennenswert näher als der zehntnächste. Die Ähnlichkeit wird genau dann verrauschter, wenn man Präzision braucht.

## Was tatsächlich passiert: HNSW-Graphen

Die meisten produktiven Vektordatenbanken vergleichen Embeddings nicht linear. Sie nutzen Algorithmen für die approximative Nächste-Nachbarn-Suche (Approximate Nearest Neighbor, ANN), am häufigsten HNSW-Graphen (Hierarchical Navigable Small World):

- **Layer 0:** Dichter Graph mit allen Vektoren
- **Höhere Layer:** Zunehmend dünnere Abkürzungsgraphen für schnelle Traversierung
- **Suchstrategie:** Oben beginnen und Layer für Layer absteigen, mit gierigen Sprüngen zu näheren Knoten

Das Ergebnis sind nicht Ihre mathematisch exakten nächsten Nachbarn. Es ist eine Näherung, gut genug für die meisten Retrieval-Aufgaben, aber empfindlich gegenüber den Parametern des Indexaufbaus und der zugrunde liegenden Datenverteilung.

## Indexstrategien und ihre Zielkonflikte

### HNSW (Standardwahl)
- **Geeignet für:** Allgemeine Ähnlichkeitssuche mit hohem Recall
- **Achtung:** Der Speicher-Overhead wächst ungefähr linear mit Datensatzgröße × `M` (Grad)
- **Tipp für die Produktion:** `M` (maximale Verbindungen pro Knoten) und `efConstruction` abstimmen; Recall gegen Indexgröße und Latenz abwägen

### IVF (Inverted File Index)
- **Geeignet für:** Sehr große Datensätze, bei denen Clustering die Suche beschleunigen kann
- **Achtung:** Vektoren nahe an Clustergrenzen können übersehen werden
- **Tipp für die Produktion:** Für mehr Effizienz mit Quantisierung kombinieren; für höheren Recall die Zahl der durchsuchten Cluster erhöhen

### Product Quantization (PQ)
- **Geeignet für:** Umgebungen mit knappem Speicher
- **Achtung:** Quantisierung bringt Fehler mit sich; hohe Kompression senkt den Recall
- **Tipp für die Produktion:** Wird oft zusammen mit IVF eingesetzt (IVF-PQ) statt allein

## RAG-Performance in der Wirklichkeit

Aus realen Deployments ergeben sich einige wiederkehrende Lehren:

- **95 % Recall reichen oft.** In der Praxis vertragen LLMs unvollkommenes Retrieval. Leicht suboptimale Nachbarn schaden der Ausgabequalität meist nicht, wenn der gefundene Kontext semantisch relevant ist.
- **Metadatenfilter ändern die Spielregeln.** Filter (Datum, Autor, Dokumenttyp) verkleinern die Kandidatenmenge. ANN-Indizes allein kommen damit schlecht zurecht. Hybride Suche (ANN + Stichwort-/strukturierte Filter) ist unverzichtbar.
- **Updates sind teuer.** Inkrementelle Updates in HNSW können langsam sein; große Einfügungen können ein Rebalancing auslösen. Die meisten produktiven Setups spielen neue Daten in Batches ein, statt sie in Echtzeit aufzunehmen.
- **Die Verteilung dominiert.** Die Performance hängt stark von der Verteilung der Vektoren ab. Geclusterte Embeddings verhalten sich bei Indexierung und Suche anders als gleichmäßig verteilte. Algorithmuswahl und Parametertuning müssen zu dieser Verteilung passen.

## Was ich heute anders mache

### Messen, was zählt
Optimieren Sie nicht allein auf recall@k. Verfolgen Sie Metriken, die mit dem Ergebnis für die Nutzer korrelieren (Relevanz der Antwort, Zufriedenheit). Ein etwas „schlechterer“ Recall kann nachgelagert bessere Ergebnisse bringen.

### Für hybride Suche entwerfen
Kombinieren Sie ANN mit lexikalischer und strukturierter Suche. Reine Vektorähnlichkeit löst Retrieval in Produktion selten allein.

### Die Datenverteilung einplanen
Kennen Sie Ihren Embedding-Raum. Sind Ihre Daten eng geclustert (z. B. domänenspezifische Korpora), funktionieren andere ANN-Einstellungen besser als bei breiten, vielfältigen Korpora.

### Pro Anwendungsfall optimieren
Die Anforderungen an Recall und Latenz unterscheiden sich. Chatbots im Kundensupport vertragen einen niedrigeren Recall als Assistenten für die juristische Recherche. Tunen Sie für Ihre Anwendung, nicht für einen Benchmark.

## Unterm Strich

Vektordatenbanken sind mächtig, aber sie sind von ihrer Konstruktion her approximativ. Das eigentliche Ziel ist nicht „perfekte Ähnlichkeit“. Es ist, Kontext zu finden, der die Antworten des LLM tatsächlich verbessert.

Messen Sie die Leistung des Systems Ende zu Ende. Cosine-Similarity-Werte sind den Nutzern egal; ihnen geht es um die Qualität der Antworten.
