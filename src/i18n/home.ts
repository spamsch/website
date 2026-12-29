export type Lang = "en" | "de";

type Example = {
  title: string;
  href?: string;
  label: string;
  input: string;
  // without AI, `ai` holds what was built instead and `person` is empty
  ai: string;
  person?: string;
  result?: string;
  note?: string;
};

type Entry = { title: string; text: string; href?: string; label?: string };

export type HomeContent = {
  metaTitle: string;
  metaDescription: string;
  ogImagePath: string;
  ogImageAlt: string;
  headline: string;
  clients: string;
  referencesTitle: string;
  references: { name: string; href?: string }[];
  proofTitle: string;
  proofColumns: [string, string, string];
  noAi: string;
  proof: Example[];
  intro: string;
  approachTitle: string;
  approach: string[];
  helpTitle: string;
  help: Entry[];
  offerTitle: string;
  offerParts: { title: string; text: string }[];
  offerCta: string;
  offerShort: string;
  offerSubject: string;
  workTitle: string;
  workNote?: string;
  work: Entry[];
  writingTitle: string;
  writing: Entry[];
  aboutTitle: string;
  about: string;
  contact: string;
};

const MERCEDES = "/blog/mercedes-plm-ai-integration-architecture";
const MERCEDES_DE = `/de${MERCEDES}`;
const SHELL = "/blog/shell-eta-exchange";
const EJET = "/blog/waas-ejet-connected-platform";
const LAUNDRY = "/blog/bardusch-rfid-laundry-platform";
const TENNIS = "/blog/wta-baseline-modernization";
const SAILING = "/blog/sap-sailing-analytics";
const FINANCE = "/blog/liquidity-hub-trade-finance-platform";
const VECTOR = "/blog/vector-search-reality-check";
const CLEAN_CORE = "/blog/sap-clean-core-reality-check";

const en: HomeContent = {
  metaTitle: "Simon Pamies | AI Integration and Cloud Architecture",
  metaDescription:
    "I connect AI to the systems your business runs on. Cloud architect with 20+ years in software, from SAP and connected devices to machine learning.",
  ogImagePath: "/images/og.png",
  ogImageAlt: "Simon Pamies: I connect AI to the systems your business runs on.",
  headline: "Two hours, and you know whether AI is worth it for the job you have in mind.",
  clients: "Simon Pamies, cloud architect. 20+ years in software, hardware and data.",
  referencesTitle: "Companies I work for, or have worked for",
  references: [
    { name: "Mercedes-Benz", href: MERCEDES },
    { name: "SAP", href: SAILING },
    { name: "Shell", href: SHELL },
    { name: "WTA Tour", href: TENNIS },
    { name: "Miele" },
  ],
  proofTitle: "Four jobs, four different answers",
  proofColumns: ["What comes in", "What the AI does", "What a person decides"],
  noAi: "No AI needed",
  proof: [
    {
      title: "A medical practice",
      label: "In use",
      input: "The conversation during the visit, and the patient's records",
      ai: "Drafts the doctor's letter and cites its sources",
      person: "The doctor reads the letter and approves it",
      result: "The letter is ready when the patient walks out. It used to take up to 10 minutes, now it takes 1 minute on average, including the doctor's check.",
      note: "Listening and writing both happen on a machine in the practice, with no cloud model involved.",
    },
    {
      title: "Company knowledge in one place",
      label: "In use with 100+ users",
      input: "Knowledge scattered across different systems",
      ai: "Searches one shared knowledge base and answers from it",
      person: "Which sources go in",
      note: "Most companies already have the answer somewhere. The work is bringing the sources together so that AI can find it.",
    },
    {
      title: "Shell",
      href: SHELL,
      label: "Proof of concept",
      input: "Emails from ships, each written differently",
      ai: "Proposes the arrival time",
      person: "An analyst confirms or corrects it",
      note: "Fixed rules couldn't cope with these emails. The same pattern fits orders that arrive as PDFs.",
    },
    {
      title: "Support tickets",
      label: "Proposal reviewed",
      input: "A form with one big text box, and an offer for a language model to sort the result",
      ai: "I read the tickets. Three fields and a dropdown later, far fewer landed with the wrong team.",
    },
  ],
  intro:
    "Bring one process, one idea or one offer a vendor has sent you. I look at how the work gets done today and tell you what I would do first, even if that has no AI in it.",
  approachTitle: "How I approach AI",
  approach: [
    "This works for a group with hundreds of applications and for a company with one ERP and nobody in IT to spare. The first step is small enough to run, measure and stop if it doesn't pay.",
    "Finance, shipping, laundry, tennis, cars: the businesses have little in common, and the questions keep coming back. Which system is right? Who is allowed to decide? What does a mistake cost? I look for the simplest thing that answers them, and I count the time people spend checking the result as part of the price.",
  ],
  helpTitle: "Where I can help",
  help: [
    {
      title: "You're about to spend money on AI.",
      text: "I read the proposal, look at your actual data and compare it with simpler ways of doing the job. Then we define a test that tells you whether the investment makes sense.",
    },
    {
      title: "Your AI pilot has to work with real business data.",
      text: "If your assistant quotes last year's price, I want to see which price list it found. I design where it gets its information (RAG) and when a person has to approve.",
    },
    {
      title: "Your data has to stay in the building.",
      text: "Then the AI moves in with it. Local AI means open-weight models such as Qwen or Mistral, running on your own hardware. I have set this up in a medical practice.",
    },
    {
      title: "Your systems run on AWS, Google Cloud or SAP BTP.",
      text: "I connect AI to what you already have. The model can come from Amazon Bedrock or SAP's generative AI hub, for example, and it reaches your data through APIs and MCP.",
    },
    {
      title: "One assistant can't do the whole job.",
      text: "An agent swarm splits it up: one agent reads, one checks, one writes. I design these multi-agent systems, with limits on what each agent may do and a log of what it did.",
    },
    {
      title: "You want to know how an attacker would get in.",
      text: "I test systems and AI assistants with local models, including abliterated ones, whose built-in refusals have been removed. Only with your written permission.",
    },
  ],
  offerTitle: "Start with two hours. 240 euros flat, plus VAT.",
  offerParts: [
    { title: "You bring", text: "One process, one idea or one vendor's offer." },
    { title: "We go through it", text: "You show me how the work gets done today. I ask the awkward questions." },
    { title: "You leave with", text: "A clear view on whether AI is worth pursuing there, and what I would do first. Within two days you also get it in writing, on one page you can pass on." },
    { title: "Where we meet", text: "By video, or at your office if you are in the Gütersloh area." },
    { title: "Your data", text: "I sign a confidentiality agreement first. Anonymised examples are enough." },
    { title: "What comes after", text: "Nothing, if you don't want it to. A typical first project costs 1,500 euros plus VAT, including the analysis and, if you need it, setting up the hardware. The hardware itself is extra. You get a fixed price before I start." },
  ],
  offerCta: "Ask for a date",
  offerShort: "Two hours, 240 euros flat, plus VAT",
  offerSubject: "Two-hour AI analysis",
  workTitle: "Selected work",
  work: [
    {
      href: MERCEDES,
      title: "Mercedes-Benz: product data that AI can work with",
      label: "Current project",
      text: "Make a car part lighter and you change what it costs, how it behaves in a crash and how it is built. Mercedes-Benz wants AI agents to weigh all of that together. I work on the integration architecture that connects the product data, and I design the AI approach that builds on it.",
    },
    {
      title: "operayo: a company on its own AI stack",
      label: "Up and running",
      text: "I run a full AI stack for my company, with a knowledge base underneath. What I recommend to clients, I have to live with myself.",
    },
    {
      href: EJET,
      title: "WAAS eJet: an electric surfboard, from the battery up",
      label: "Hardware, firmware and cloud",
      text: "I co-developed the battery pack, defined the mainboard with GPS and a mobile connection, and designed the charging stations and the cloud behind them. The board pulls 8 kW with a person standing on it, so its safety rules are fixed in code. No AI gets to improvise there.",
    },
    {
      href: LAUNDRY,
      title: "Industrial laundry: 60 million RFID scans a week",
      label: "Sensors and SAP",
      text: "Twelve million garments, each scanned about five times a week. I designed the platform on SAP BTP that takes in the scans, removes duplicates and keeps the history. A forecast built on double-counted laundry would be worthless.",
    },
    {
      href: FINANCE,
      title: "Trade finance on SAP BTP",
      text: "Invoices, eligibility checks and funding in one workflow, designed so that an auditor can trace every decision. Any AI that touches money needs that groundwork first.",
    },
    {
      href: TENNIS,
      title: "WTA: a new system while the tour kept playing",
      label: "Replacing a legacy system",
      text: "Rankings are due every Monday, and prize money can't wait either. I designed the platform that replaced a decades-old system without missing a tournament. Rankings stay fixed rules. AI can help explain them.",
    },
  ],
  writingTitle: "Writing",
  writing: [
    {
      href: VECTOR,
      title: "Why AI assistants miss documents you know are there",
      text: "And how to tell whether yours finds the right ones.",
    },
    {
      href: CLEAN_CORE,
      title: "Cleaning up a large SAP system",
      text: "What it takes to move custom logic out of a large SAP system that has been collecting it for decades.",
    },
  ],
  aboutTitle: "About me",
  about:
    "I founded two IT consultancies and grew teams to 12+ employees, led engineering teams of 40+ people, and architected cloud products serving 5M+ users. I like systems that are still running, and still understandable, years after I've left the room. I also work as an architect or interim CTO.",
  contact:
    "Tell me which part of your process is slowing the team down and which systems are involved:",
};

const de: HomeContent = {
  metaTitle: "Simon Pamies | KI-Integration und Cloud-Architektur",
  metaDescription:
    "Ich bringe KI in die Systeme, mit denen Ihr Unternehmen arbeitet. Über 20 Jahre Erfahrung mit Software, von SAP über vernetzte Geräte bis zu maschinellem Lernen.",
  ogImagePath: "/images/og-de.png",
  ogImageAlt: "Simon Pamies: Ich bringe KI in die Systeme, mit denen Ihr Unternehmen arbeitet.",
  headline: "Nach zwei Stunden wissen Sie, ob sich KI für Ihre Aufgabe lohnt.",
  clients: "Simon Pamies, Cloud-Architekt. Über 20 Jahre Software, Hardware und Daten.",
  referencesTitle: "Unternehmen, für die ich arbeite oder gearbeitet habe",
  references: [
    { name: "Mercedes-Benz", href: MERCEDES_DE },
    { name: "SAP", href: SAILING },
    { name: "Shell", href: SHELL },
    { name: "WTA Tour", href: TENNIS },
    { name: "Miele" },
  ],
  proofTitle: "Vier Aufgaben, vier verschiedene Antworten",
  proofColumns: ["Was hereinkommt", "Was die KI macht", "Was ein Mensch entscheidet"],
  noAi: "Ohne KI gelöst",
  proof: [
    {
      title: "Eine Arztpraxis",
      label: "Im Einsatz",
      input: "Das Gespräch in der Sprechstunde und die Patientenakte",
      ai: "Entwirft den Arztbrief und nennt die Quellen",
      person: "Ärztin oder Arzt liest den Brief und gibt ihn frei",
      result: "Der Brief ist fertig, wenn der Patient aus der Tür geht. Früher hat er bis zu 10 Minuten gekostet, heute im Schnitt 1 Minute, das Prüfen eingerechnet.",
      note: "Zuhören und Schreiben laufen auf einem Rechner in der Praxis, ganz ohne Cloud-Modell.",
    },
    {
      title: "Firmenwissen an einem Ort",
      label: "Im Einsatz mit über 100 Nutzern",
      input: "Wissen, das über verschiedene Systeme verstreut ist",
      ai: "Durchsucht eine gemeinsame Wissensdatenbank und antwortet daraus",
      person: "Welche Quellen hineinkommen",
      note: "Die Antwort liegt in den meisten Unternehmen schon irgendwo. Die Arbeit besteht darin, die Quellen so zusammenzuführen, dass KI sie findet.",
    },
    {
      title: "Shell",
      href: SHELL,
      label: "Proof of Concept",
      input: "E-Mails von Schiffen, jede anders geschrieben",
      ai: "Schlägt die Ankunftszeit vor",
      person: "Bestätigt oder korrigiert sie",
      note: "Feste Regeln sind an diesen E-Mails gescheitert. Das Muster passt auch auf Bestellungen, die als PDF kommen.",
    },
    {
      title: "Support-Tickets",
      label: "Angebot geprüft",
      input: "Ein Formular mit einem einzigen Textfeld und ein Angebot für ein Sprachmodell, das die Tickets sortiert",
      ai: "Ich habe die Tickets gelesen. Drei Felder und eine Auswahlliste später landeten deutlich weniger beim falschen Team.",
    },
  ],
  intro:
    "Bringen Sie einen Ablauf mit, eine Idee oder das Angebot eines Anbieters. Ich sehe mir an, wie heute gearbeitet wird, und sage Ihnen, womit ich anfangen würde. Auch wenn darin keine KI vorkommt.",
  approachTitle: "Wie ich an KI herangehe",
  approach: [
    "Das geht im Konzern mit Hunderten Anwendungen genauso wie im Betrieb mit einem ERP und niemandem, der in der IT gerade Zeit hat. Der erste Schritt ist klein genug, um ihn auszuprobieren, zu messen und wieder zu beenden, wenn er sich nicht rechnet.",
    "Finanzen, Schifffahrt, Wäscherei, Tennis, Autos: Die Branchen haben wenig gemeinsam, und die Fragen kommen immer wieder. Welches System hat recht? Wer darf entscheiden? Was kostet ein Fehler? Ich suche die einfachste Lösung, die darauf eine Antwort gibt. Die Zeit, die Ihre Leute mit dem Prüfen der Ergebnisse verbringen, rechne ich zum Preis dazu.",
  ],
  helpTitle: "Wobei ich helfe",
  help: [
    {
      title: "Sie wollen Geld für KI ausgeben.",
      text: "Ich lese das Angebot, sehe mir Ihre echten Daten an und vergleiche beides mit einfacheren Wegen zum selben Ergebnis. Dann legen wir einen Test fest, der zeigt, ob sich die Investition lohnt.",
    },
    {
      title: "Ihr KI-Pilot muss mit echten Geschäftsdaten zurechtkommen.",
      text: "Wenn Ihr Assistent den Preis vom letzten Jahr nennt, will ich wissen, welche Preisliste er gefunden hat. Ich lege fest, woher er seine Informationen bekommt (RAG) und wann ein Mensch zustimmen muss.",
    },
    {
      title: "Ihre Daten müssen im Haus bleiben.",
      text: "Dann zieht die KI zu Ihnen. Lokale KI heißt: Open-Weight-Modelle wie Qwen oder Mistral laufen auf Ihrer eigenen Hardware. In einer Arztpraxis habe ich das so eingerichtet.",
    },
    {
      title: "Ihre Systeme laufen auf AWS, Google Cloud oder SAP BTP.",
      text: "Ich binde KI an das an, was Sie schon haben. Das Modell kann zum Beispiel aus Amazon Bedrock oder dem Generative AI Hub von SAP kommen, an Ihre Daten gelangt es über APIs und MCP.",
    },
    {
      title: "Ein Assistent allein schafft die Aufgabe nicht.",
      text: "Ein Agentenschwarm teilt sie auf: Ein Agent liest, einer prüft, einer schreibt. Ich entwerfe solche Multi-Agenten-Systeme und lege fest, was jeder Agent darf und was protokolliert wird.",
    },
    {
      title: "Sie wollen wissen, wie ein Angreifer hineinkäme.",
      text: "Ich teste Systeme und KI-Assistenten mit lokalen Modellen, auch mit abliterierten, denen die eingebauten Verweigerungen entfernt wurden. Nur mit Ihrer schriftlichen Erlaubnis.",
    },
  ],
  offerTitle: "Fangen Sie mit zwei Stunden an. 240 Euro pauschal, zzgl. MwSt.",
  offerParts: [
    { title: "Sie bringen mit", text: "Einen Ablauf, eine Idee oder das Angebot eines Anbieters." },
    { title: "Wir gehen es durch", text: "Sie zeigen mir, wie heute gearbeitet wird. Ich stelle die unbequemen Fragen." },
    { title: "Sie nehmen mit", text: "Eine klare Einschätzung, ob sich KI dort lohnt, und womit ich anfangen würde. Innerhalb von zwei Tagen bekommen Sie das auch schriftlich, auf einer Seite zum Weitergeben." },
    { title: "Wo wir uns treffen", text: "Per Video, im Raum Gütersloh auch bei Ihnen vor Ort." },
    { title: "Ihre Daten", text: "Ich unterschreibe vorher eine Vertraulichkeitsvereinbarung. Anonymisierte Beispiele genügen." },
    { title: "Wie es weitergeht", text: "Gar nicht, wenn Sie nicht wollen. Ein typisches erstes Projekt kostet 1.500 Euro zzgl. MwSt., einschließlich Analyse und, falls nötig, Einrichtung der Hardware. Die Hardware selbst kommt dazu. Den Festpreis kennen Sie, bevor ich anfange." },
  ],
  offerCta: "Termin anfragen",
  offerShort: "Zwei Stunden, 240 Euro pauschal, zzgl. MwSt.",
  offerSubject: "KI-Analyse, zwei Stunden",
  workTitle: "Ausgewählte Projekte",
  workNote: "Der Bericht zu Mercedes-Benz ist auf Deutsch, die übrigen sind auf Englisch.",
  work: [
    {
      href: MERCEDES_DE,
      title: "Mercedes-Benz: Produktdaten, mit denen KI arbeiten kann",
      label: "Aktuelles Projekt",
      text: "Wer ein Bauteil leichter macht, ändert auch seine Kosten, sein Verhalten beim Crash und seine Fertigung. Mercedes-Benz will, dass KI-Agenten das alles zusammen abwägen. Ich arbeite an der Integrationsarchitektur, die die Produktdaten verbindet, und entwerfe den KI-Ansatz, der darauf aufbaut.",
    },
    {
      title: "operayo: eine Firma auf ihrem eigenen KI-Stack",
      label: "In Betrieb",
      text: "Für meine Firma betreibe ich einen vollständigen KI-Stack mit einer Wissensdatenbank als Grundlage. Was ich Kunden empfehle, muss ich also selbst aushalten.",
    },
    {
      href: EJET,
      title: "WAAS eJet: ein elektrisches Surfboard, vom Akku aufwärts",
      label: "Hardware, Firmware und Cloud",
      text: "Ich habe den Akku mitentwickelt, die Hauptplatine mit GPS und Mobilfunk festgelegt und die Ladestationen samt Cloud entworfen. Das Board zieht 8 kW, während jemand darauf steht. Die Sicherheitsregeln sind deshalb fest programmiert. Improvisieren darf dort keine KI.",
    },
    {
      href: LAUNDRY,
      title: "Industriewäscherei: 60 Millionen RFID-Scans pro Woche",
      label: "Sensorik und SAP",
      text: "Zwölf Millionen Wäschestücke, jedes etwa fünfmal pro Woche gescannt. Ich habe die Plattform auf SAP BTP entworfen, die die Scans annimmt, Dubletten entfernt und den Verlauf aufbewahrt. Eine Prognose auf doppelt gezählter Wäsche wäre wertlos.",
    },
    {
      href: FINANCE,
      title: "Handelsfinanzierung auf SAP BTP",
      text: "Rechnungen, Ankaufsprüfung und Finanzierung in einem Ablauf, in dem die Wirtschaftsprüfung jede Entscheidung nachvollziehen kann. Ohne diese Vorarbeit sollte KI nicht in die Nähe von Geld kommen.",
    },
    {
      href: TENNIS,
      title: "WTA: ein neues System, während die Tour weiterspielt",
      label: "Altsystem abgelöst",
      text: "Die Rangliste muss jeden Montag stehen, und auch das Preisgeld kann nicht warten. Ich habe die Plattform entworfen, die ein jahrzehntealtes System abgelöst hat, ohne einen Turniertermin zu verpassen. Die Rangliste bleibt feste Regel. KI kann helfen, sie zu erklären.",
    },
  ],
  writingTitle: "Texte",
  writing: [
    {
      href: VECTOR,
      title: "Warum KI-Assistenten Dokumente übersehen, die nachweislich da sind",
      text: "Und woran Sie merken, ob Ihrer die richtigen findet.",
    },
    {
      href: CLEAN_CORE,
      title: "Ein großes SAP-System aufräumen",
      text: "Was dazugehört, eigene Logik aus einem großen SAP-System zu lösen, das sie seit Jahrzehnten ansammelt.",
    },
  ],
  aboutTitle: "Über mich",
  about:
    "Ich habe zwei IT-Beratungen gegründet und Teams auf mehr als 12 Beschäftigte aufgebaut, Entwicklungsteams mit über 40 Leuten geleitet und Cloud-Produkte für mehr als 5 Millionen Menschen entworfen. Ich mag Systeme, die noch laufen und die man noch versteht, wenn ich seit Jahren weg bin. Ich arbeite auch als Architekt oder CTO auf Zeit.",
  contact: "Schreiben Sie mir, wo es bei Ihnen hakt und welche Systeme beteiligt sind:",
};

export const home: Record<Lang, HomeContent> = { en, de };
