export type Lang = "en" | "de";

type Example = { title: string; href?: string; result: string; text: string };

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
const TENNIS_AI = "/blog/wta-tennis-analytics";
const SAILING = "/blog/sap-sailing-analytics";
const FINANCE = "/blog/liquidity-hub-trade-finance-platform";
const VECTOR = "/blog/vector-search-reality-check";
const OFFER_CHECK_DE = "/de/blog/ki-angebot-pruefen";
const CLEAN_CORE = "/blog/sap-clean-core-reality-check";

const en: HomeContent = {
  metaTitle: "AI advice before you sign | Simon Pamies",
  metaDescription:
    "I check your AI proposal before you sign: two hours, 240 euros flat plus VAT, one page in writing. AI advisor and cloud architect in Gütersloh, Germany.",
  ogImagePath: "/images/og.png",
  ogImageAlt: "Simon Pamies: I check your AI proposal before you sign.",
  headline: "I check your AI proposal before you sign.",
  clients: "Simon Pamies, AI advisor and cloud architect. 20+ years in software, hardware and data.",
  referencesTitle: "Some companies I work for, or have worked for",
  references: [
    { name: "Mercedes-Benz", href: MERCEDES },
    { name: "SAP", href: SAILING },
    { name: "Shell", href: SHELL },
    { name: "WTA Tour", href: TENNIS },
    { name: "Miele" },
  ],
  proofTitle: "Four examples",
  proof: [
    {
      title: "Support tickets",
      result: "No AI needed",
      text: "A vendor wanted to sort them with a language model. I read the tickets, and three fields and a dropdown did the job.",
    },
    {
      title: "A medical practice",
      result: "1 minute instead of up to 10",
      text: "That is what a doctor's letter takes on average now, including the check. The AI listens during the visit and writes the draft, on a machine in the practice.",
    },
    {
      title: "Company knowledge",
      result: "100+ people get answers",
      text: "The knowledge used to be scattered across different systems. Now AI searches it in one place.",
    },
    {
      title: "WTA Tour",
      href: TENNIS_AI,
      result: "Tomorrow's rankings, today",
      text: "Early AI, years before ChatGPT: from schedule, points and form it worked out who could still reach the WTA Finals. That helped with planning. The official rankings stayed fixed rules.",
    },
  ],
  intro:
    "For companies where nobody has the time to check what a vendor promises. After two hours you know whether the AI is worth its price and what I would do first, even if that has no AI in it. No proposal yet? Bring your plan, a process or an idea. I advise you and help you along the way.",
  approachTitle: "How I approach AI",
  approach: [
    "This works for a group with hundreds of applications and for a company with a handful. The first step is small enough to run, measure and stop if it doesn't pay.",
    "Finance, shipping, laundry, tennis, cars: the businesses have little in common, and the questions keep coming back. Which system is right? Who is allowed to decide? What does a mistake cost? I look for the simplest thing that answers them, and I count the time people spend checking the result as part of the price.",
  ],
  helpTitle: "Where I can help",
  help: [
    {
      title: "A vendor wants to sell you AI.",
      text: "I read the proposal, look at your actual data and compare it with simpler ways of doing the job. Then we define a test the vendor has to pass before you pay the full price.",
    },
    {
      title: "Your AI pilot has to work with real business data.",
      text: "If your assistant quotes last year's price, I want to see which price list it found. I define where it gets its information and when a person has to approve.",
    },
    {
      title: "Your data has to stay in the building.",
      text: "Then the AI moves in with it. It can run on your own hardware, without sending anything to the cloud. I have set this up in a medical practice and others.",
    },
    {
      title: "The AI has to fit the systems you have.",
      text: "That can be your ERP, SAP, or whatever you run on AWS or Google Cloud. I advise you on the connection and on what the AI may see and change.",
    },
  ],
  offerTitle: "Start with two hours. 240 euros flat, plus VAT.",
  offerParts: [
    { title: "You bring", text: "The vendor's proposal and a few real examples of the work. A process or an idea is fine too." },
    { title: "We go through it", text: "You show me how the work gets done today. I ask what a mistake costs and who would notice it." },
    { title: "You leave with", text: "A clear recommendation: sign, renegotiate, test smaller or leave it. Within two days you also get it in writing, on one page you can pass on." },
    { title: "Where we meet", text: "By video, or at your office if you are in the Gütersloh area." },
    { title: "Your data", text: "I sign a confidentiality agreement first. Anonymised examples are enough." },
    { title: "What comes after", text: "Nothing, if you don't want it to. If you want me to stay involved, you get a fixed price after the analysis and before I start." },
  ],
  offerCta: "Ask for a date",
  offerShort: "Two hours, 240 euros flat, plus VAT",
  offerSubject: "Check my AI proposal",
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
  metaTitle: "KI-Beratung in Gütersloh: Angebot prüfen lassen | Simon Pamies",
  metaDescription:
    "Ich prüfe Ihr KI-Angebot, bevor Sie unterschreiben: zwei Stunden, 240 Euro pauschal zzgl. MwSt., das Ergebnis schriftlich auf einer Seite.",
  ogImagePath: "/images/og-de.png",
  ogImageAlt: "Simon Pamies: Ich prüfe Ihr KI-Angebot, bevor Sie unterschreiben.",
  headline: "Ich prüfe Ihr KI-Angebot, bevor Sie unterschreiben.",
  clients: "Simon Pamies, KI-Berater und Cloud-Architekt. Über 20 Jahre Software, Hardware und Daten.",
  referencesTitle: "Einige Unternehmen, für die ich arbeite oder gearbeitet habe",
  references: [
    { name: "Mercedes-Benz", href: MERCEDES_DE },
    { name: "SAP", href: SAILING },
    { name: "Shell", href: SHELL },
    { name: "WTA Tour", href: TENNIS },
    { name: "Miele" },
  ],
  proofTitle: "Vier Beispiele",
  proof: [
    {
      title: "Support-Tickets",
      result: "Keine KI nötig",
      text: "Ein Anbieter wollte sie mit einem Sprachmodell sortieren. Ich habe die Tickets gelesen, und drei Felder und eine Auswahlliste haben gereicht.",
    },
    {
      title: "Eine Arztpraxis",
      result: "1 Minute statt bis zu 10",
      text: "So lange dauert ein Arztbrief heute im Schnitt, das Prüfen eingerechnet. Die KI hört in der Sprechstunde zu und schreibt den Entwurf, auf einem Rechner in der Praxis.",
    },
    {
      title: "Firmenwissen",
      result: "Antworten für über 100 Leute",
      text: "Das Wissen war über verschiedene Systeme verstreut. Jetzt durchsucht KI es an einem Ort.",
    },
    {
      title: "WTA Tour",
      href: TENNIS_AI,
      result: "Die Rangliste von morgen",
      text: "Frühe KI, Jahre vor ChatGPT: Aus Spielplan, Punkten und Form hat sie berechnet, wer es noch zu den WTA Finals schaffen kann. Das half bei der Planung. Die offizielle Rangliste blieb feste Regel.",
    },
  ],
  intro:
    "Für Unternehmen, in denen gerade niemand Zeit hat, die Versprechen eines Anbieters zu prüfen. Nach zwei Stunden wissen Sie, ob die KI ihr Geld wert ist und womit ich anfangen würde. Auch wenn darin keine KI vorkommt. Noch kein Angebot? Dann bringen Sie Ihren Plan, einen Ablauf oder eine Idee mit. Ich berate Sie und helfe Ihnen auch bei der Umsetzung.",
  approachTitle: "Wie ich an KI herangehe",
  approach: [
    "Das geht im Konzern mit Hunderten Anwendungen genauso wie im Betrieb mit einer Handvoll. Der erste Schritt ist klein genug, um ihn auszuprobieren, zu messen und wieder zu beenden, wenn er sich nicht rechnet.",
    "Finanzen, Schifffahrt, Wäscherei, Tennis, Autos: Die Branchen haben wenig gemeinsam, und die Fragen kommen immer wieder. Welches System hat recht? Wer darf entscheiden? Was kostet ein Fehler? Ich suche die einfachste Lösung, die darauf eine Antwort gibt. Die Zeit, die Ihre Leute mit dem Prüfen der Ergebnisse verbringen, rechne ich zum Preis dazu.",
  ],
  helpTitle: "Wobei ich helfe",
  help: [
    {
      title: "Ein Anbieter will Ihnen KI verkaufen.",
      text: "Ich lese das Angebot, sehe mir Ihre echten Daten an und vergleiche beides mit einfacheren Wegen zum selben Ergebnis. Dann legen wir einen Test fest, den der Anbieter bestehen muss, bevor Sie den vollen Preis zahlen.",
    },
    {
      title: "Ihr KI-Pilot muss mit echten Geschäftsdaten zurechtkommen.",
      text: "Wenn Ihr Assistent den Preis vom letzten Jahr nennt, will ich wissen, welche Preisliste er gefunden hat. Ich lege fest, woher er seine Informationen bekommt und wann ein Mensch zustimmen muss.",
    },
    {
      title: "Ihre Daten müssen im Haus bleiben.",
      text: "Dann zieht die KI zu Ihnen. Sie kann auf Ihrer eigenen Hardware laufen, ohne etwas in die Cloud zu schicken. In einer Arztpraxis und anderswo habe ich das so eingerichtet.",
    },
    {
      title: "Die KI muss zu Ihren Systemen passen.",
      text: "Das kann Ihr ERP sein, SAP oder das, was Sie bei AWS oder Google Cloud betreiben. Ich berate Sie bei der Anbindung und dabei, was die KI sehen und ändern darf.",
    },
  ],
  offerTitle: "Fangen Sie mit zwei Stunden an. 240 Euro pauschal, zzgl. MwSt.",
  offerParts: [
    { title: "Sie bringen mit", text: "Das Angebot des Anbieters und ein paar echte Beispiele aus dem Alltag. Ein Ablauf oder eine Idee geht auch." },
    { title: "Wir gehen es durch", text: "Sie zeigen mir, wie heute gearbeitet wird. Ich frage, was ein Fehler kostet und wer ihn bemerken würde." },
    { title: "Sie nehmen mit", text: "Eine klare Empfehlung: unterschreiben, nachverhandeln, kleiner testen oder lassen. Innerhalb von zwei Tagen bekommen Sie sie auch schriftlich, auf einer Seite zum Weitergeben." },
    { title: "Wo wir uns treffen", text: "Per Video, im Raum Gütersloh auch bei Ihnen vor Ort." },
    { title: "Ihre Daten", text: "Ich unterschreibe vorher eine Vertraulichkeitsvereinbarung. Anonymisierte Beispiele genügen." },
    { title: "Wie es weitergeht", text: "Gar nicht, wenn Sie nicht wollen. Soll ich weiter dabeibleiben, bekommen Sie nach der Analyse einen Festpreis, bevor ich anfange." },
  ],
  offerCta: "Termin anfragen",
  offerShort: "Zwei Stunden, 240 Euro pauschal, zzgl. MwSt.",
  offerSubject: "KI-Angebot prüfen",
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
      href: OFFER_CHECK_DE,
      title: "KI-Angebot auf dem Tisch: Was ich prüfe, bevor Sie unterschreiben",
      text: "Sechs Punkte und die Geschichte von den Support-Tickets.",
    },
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
