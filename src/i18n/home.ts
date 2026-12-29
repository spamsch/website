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
  proof: Example[];
  intro: string;
  whyTitle: string;
  why: string;
  whyLink: string;
  stepsTitle: string;
  steps: { title: string; text: string }[];
  helpTitle: string;
  help: Entry[];
  offerTitle: string;
  offerParts: { title: string; text: string }[];
  offerAfter: string;
  offerCta: string;
  offerShort: string;
  offerSubject: string;
  workTitle: string;
  workNote?: string;
  work: Entry[];
  writingTitle: string;
  writing: Entry[];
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
  metaTitle: "AI project reviews and implementation support | Simon Pamies",
  metaDescription: "I review AI proposals and projects already under way. Two hours for 240 euros plus VAT. You get my recommendation on one page within two days.",
  ogImagePath: "/images/og.png",
  ogImageAlt: "Simon Pamies: I check your AI proposal before you sign.",
  headline: "I check your AI project. If it holds up, I stay until it runs.",
  clients: "Simon Pamies, AI advisor and cloud architect. 20+ years in software, hardware and data.",
  referencesTitle: "Some companies I work for, or have worked for",
  references: [
    { name: "Mercedes-Benz", href: MERCEDES },
    { name: "SAP", href: SAILING },
    { name: "Shell", href: SHELL },
    { name: "WTA Tour", href: TENNIS },
    { name: "Miele" },
  ],
  proof: [
    {
      title: "A medical practice",
      result: "1 minute per letter on average",
      text: "A doctor reads every letter. That minute includes the review. The AI runs on a computer at the practice.",
    },
    {
      title: "Company knowledge",
      result: "100+ people get answers",
      text: "You no longer have to know which system holds the answer before you ask.",
    },
    {
      title: "WTA Tour",
      href: TENNIS_AI,
      result: "Tomorrow's rankings, today",
      text: "Years before ChatGPT: the model took the remaining tournaments, the points still on offer and each player's form, and showed who could still reach the WTA Finals.",
    },
    {
      title: "Support tickets",
      result: "No AI needed",
      text: "A vendor wanted to sort them with a language model. I read the tickets first. Three fields and a dropdown did the job.",
    },
  ],
  intro: "Before you spend money on AI, I want to know what work the AI is supposed to take off your hands. If the project is already under way, I look at who is doing that work today. I have seen enough of these projects to tell you whether it will work out that way.",
  whyTitle: "Why me",
  why: "I build AI systems, and I enjoy it. First I check whether software you already pay for can do the job just as well.",
  whyLink: "See the projects",
  stepsTitle: "How the review works",
  steps: [
    { title: "We arrange a time", text: "We meet by video. If you are in or near Gütersloh, I can come to your office." },
    {
      title: "What to bring",
      text: "I sign a confidentiality agreement first. Bring the proposal or your plan. If work has already started, show me how far you have got. Either way, I need a few real examples, anonymised if you like.",
    },
    {
      title: "Two hours",
      text: "You show me how you handle one of those cases today. I ask what a mistake costs. At the end I tell you which way I lean.",
    },
    {
      title: "You get one page",
      text: "Within two days, with my recommendation and what I would do first.",
    },
  ],
  helpTitle: "What else I help with",
  help: [
    {
      title: "Testing with your own data",
      text: "If your assistant quotes last year's price, I want to see which price list it found. We work out which price list applies and when someone needs to approve the price.",
    },
    {
      title: "Your data has to stay in the building.",
      text: "The AI can run on your own hardware without sending data to the cloud. I set it up that way for a medical practice.",
    },
    {
      title: "What the AI can read and change",
      text: "I advise on connecting AI to SAP and other ERP systems, and to applications on AWS or Google Cloud. We decide which data the AI can read and which it can also change.",
    },
    {
      title: "IT architect or interim CTO",
      text: "I founded two IT consultancies, led engineering teams of over 40 people and architected cloud products serving more than five million users.",
    },
  ],
  offerTitle: "The offer",
  offerParts: [
    {
      title: "In the two hours",
      text: "We go through real cases and look at your systems and data. The question is always where AI takes work off your hands, and where it does not.",
    },
    {
      title: "At the end of the meeting",
      text: "You have my first assessment: whether I would sign, renegotiate, try it on a smaller scale or walk away. If the project is already running: carry on, change course or stop.",
    },
    {
      title: "Within two days",
      text: "The same recommendation worked out on one page, with what I would do first. You can forward it as it is.",
    },
  ],
  offerAfter: "If I recommend going ahead, I can work with you from the first test through to production. I quote a separate fixed price for that work up front.",
  offerCta: "Request a meeting",
  offerShort: "Two hours, 240 euros flat, plus VAT",
  offerSubject: "Check my AI project",
  workTitle: "Selected work",
  work: [
    {
      href: MERCEDES,
      title: "Mercedes-Benz: product data that AI can work with",
      label: "Current project",
      text: "Make a car part lighter and you change what it costs, how it behaves in a crash and how it is made. Mercedes-Benz wants AI agents to consider all three. I work on the integration architecture and design the AI approach.",
    },
    {
      title: "operayo: a company on its own AI stack",
      label: "Up and running",
      text: "I run a full AI stack for operayo. At its core are a knowledge base that holds what the company knows in one place, and a software factory in which AI agents build software.",
    },
    {
      href: EJET,
      title: "WAAS eJet: an electric surfboard, from the battery up",
      label: "Hardware, firmware and cloud",
      text: "I co-developed the battery pack, defined the mainboard and designed the charging stations and the cloud platform. With 8 kW under your feet, the safety rules are fixed in code, without AI.",
    },
    {
      href: LAUNDRY,
      title: "Industrial laundry: 60 million RFID scans a week",
      label: "Sensors and SAP",
      text: "Twelve million garments, each scanned about five times a week. If a gateway sends the same scans twice, you have not got twice as much laundry. My platform on SAP BTP counts them once.",
    },
    {
      href: FINANCE,
      title: "Trade finance on SAP BTP",
      text: "I designed the workflow so an auditor can trace each invoice from the eligibility check to the payout.",
    },
    {
      href: TENNIS,
      title: "WTA: a new system while the tour kept playing",
      label: "Rankings and prize money",
      text: "The rankings had to be ready every Monday morning, even during the switchover. I designed the new architecture, and we planned the migration around the tournament calendar.",
    },
  ],
  writingTitle: "Writing",
  writing: [
    {
      href: VECTOR,
      title: "Why AI assistants miss documents you know are there",
      text: "How vector search works and why it sometimes misses a close match.",
    },
    {
      href: CLEAN_CORE,
      title: "Cleaning up a large SAP system",
      text: "Which custom code I would keep in the SAP core and what I would move to SAP BTP.",
    },
  ],
  contact: "Send a few lines about your project to",
};

const de: HomeContent = {
  metaTitle: "KI-Beratung in Gütersloh: KI-Projekt prüfen und begleiten | Simon Pamies",
  metaDescription: "Ich prüfe Ihr geplantes oder laufendes KI-Projekt. Zwei Stunden für 240 Euro pauschal zzgl. MwSt. Innerhalb von zwei Tagen bekommen Sie meine Empfehlung auf einer Seite.",
  ogImagePath: "/images/og-de.png",
  ogImageAlt: "Simon Pamies: Ich prüfe Ihr KI-Angebot, bevor Sie unterschreiben.",
  headline: "Ich prüfe Ihr KI-Projekt. Wenn es trägt, bleibe ich, bis es läuft.",
  clients: "Simon Pamies, KI-Berater und Cloud-Architekt. Über 20 Jahre Software, Hardware und Daten.",
  referencesTitle: "Einige Unternehmen, für die ich arbeite oder gearbeitet habe",
  references: [
    { name: "Mercedes-Benz", href: MERCEDES_DE },
    { name: "SAP", href: SAILING },
    { name: "Shell", href: SHELL },
    { name: "WTA Tour", href: TENNIS },
    { name: "Miele" },
  ],
  proof: [
    {
      title: "Eine Arztpraxis",
      result: "Im Schnitt 1 Minute pro Arztbrief",
      text: "Eine Ärztin oder ein Arzt liest jeden Brief. Die Zeit dafür ist mitgerechnet. Die KI läuft auf einem Rechner in der Praxis.",
    },
    {
      title: "Firmenwissen",
      result: "Antworten für über 100 Leute",
      text: "Wer eine Frage hat, muss vorher nicht mehr wissen, in welchem System die Antwort steht.",
    },
    {
      title: "WTA Tour",
      href: TENNIS_AI,
      result: "Die Rangliste von morgen",
      text: "Jahre vor ChatGPT: Das Modell rechnete mit dem verbleibenden Spielplan, den Punkten, die es noch zu holen gab, und der Form der Spielerinnen. So zeigte es, wer die WTA Finals noch erreichen konnte.",
    },
    {
      title: "Support-Tickets",
      result: "Keine KI nötig",
      text: "Ein Anbieter wollte sie mit einem Sprachmodell sortieren. Ich habe zuerst die Tickets gelesen. Drei Felder und eine Auswahlliste haben gereicht.",
    },
  ],
  intro: "Bevor Sie Geld für KI ausgeben, will ich wissen, welche Arbeit Ihnen die KI abnehmen soll. Läuft das Projekt schon, schaue ich mir an, wer diese Arbeit heute macht. Ich habe genug solcher Projekte gesehen, um Ihnen zu sagen, ob das so aufgeht.",
  whyTitle: "Warum ich",
  why: "Ich baue KI-Systeme, und ich baue sie gern. Vorher sehe ich nach, ob eines der Programme, die Sie schon bezahlen, die Arbeit genauso gut erledigt.",
  whyLink: "Zu den Projekten",
  stepsTitle: "So läuft die Prüfung ab",
  steps: [
    { title: "Wir vereinbaren einen Termin", text: "Wir sprechen per Video. Im Raum Gütersloh komme ich auch zu Ihnen." },
    {
      title: "Was Sie mitbringen",
      text: "Ich unterschreibe zuerst eine Vertraulichkeitsvereinbarung. Bringen Sie Ihr Angebot oder Ihren Plan mit. Läuft das Projekt schon, zeigen Sie mir, wie weit Sie sind. Ein paar echte Beispiele brauche ich in beiden Fällen, gern anonymisiert.",
    },
    {
      title: "Zwei Stunden",
      text: "Sie zeigen mir an einem Ihrer Beispiele, wie Sie heute vorgehen. Ich frage, was ein Fehler kostet. Am Ende sage ich Ihnen, wozu ich tendiere.",
    },
    {
      title: "Sie bekommen eine Seite",
      text: "Innerhalb von zwei Tagen, mit meiner Empfehlung und dem, was ich als Erstes tun würde.",
    },
  ],
  helpTitle: "Wobei ich sonst noch helfe",
  help: [
    {
      title: "Der Test mit Ihren Daten",
      text: "Wenn Ihr Assistent den Preis vom letzten Jahr nennt, will ich wissen, welche Preisliste er gefunden hat. Ich kläre mit Ihnen, welche Preisliste gilt und wann jemand den Preis freigeben muss.",
    },
    {
      title: "Ihre Daten müssen im Haus bleiben.",
      text: "Die KI kann auf einem Rechner bei Ihnen laufen, ohne Daten in die Cloud zu schicken. So habe ich es für eine Arztpraxis eingerichtet.",
    },
    {
      title: "Was die KI lesen und ändern darf",
      text: "Ich berate Sie bei der Anbindung an ERP-Systeme von SAP und anderen Anbietern sowie an Anwendungen auf AWS oder Google Cloud. Wir klären, welche Daten die KI lesen und welche sie auch ändern darf.",
    },
    {
      title: "IT-Architekt oder CTO auf Zeit",
      text: "Ich habe zwei IT-Beratungen gegründet, Entwicklungsteams mit über 40 Leuten geleitet und Cloud-Produkte für mehr als 5 Millionen Menschen entworfen.",
    },
  ],
  offerTitle: "Das Angebot",
  offerParts: [
    {
      title: "In den zwei Stunden",
      text: "Wir gehen echte Vorgänge durch und sehen uns Ihre Systeme und Daten an. Die Frage ist immer, wo KI Ihnen Arbeit abnimmt und wo nicht.",
    },
    {
      title: "Am Ende des Gesprächs",
      text: "Sie haben meine erste Einschätzung: ob ich unterschreiben, nachverhandeln, kleiner testen oder es lassen würde. Läuft das Projekt schon: weitermachen, umbauen oder aufhören.",
    },
    {
      title: "Innerhalb von zwei Tagen",
      text: "Dieselbe Empfehlung ausgearbeitet auf einer Seite, mit dem, was ich als Erstes tun würde. Sie können sie weitergeben.",
    },
  ],
  offerAfter: "Wenn ich Ihnen zu dem Projekt rate, begleite ich Sie auf Wunsch vom ersten Test bis in den Betrieb. Für diese Arbeit nenne ich Ihnen vorab einen eigenen Festpreis.",
  offerCta: "Termin anfragen",
  offerShort: "Zwei Stunden, 240 Euro pauschal, zzgl. MwSt.",
  offerSubject: "KI-Projekt prüfen",
  workTitle: "Ausgewählte Projekte",
  workNote: "Der Bericht zu Mercedes-Benz ist auf Deutsch, die übrigen sind auf Englisch.",
  work: [
    {
      href: MERCEDES_DE,
      title: "Mercedes-Benz: Produktdaten, mit denen KI arbeiten kann",
      label: "Aktuelles Projekt",
      text: "Wer ein Bauteil leichter macht, ändert auch die Kosten, das Crashverhalten und die Fertigung. KI-Agenten sollen das alles zusammen betrachten. Ich arbeite an der Integrationsarchitektur und entwerfe den KI-Ansatz.",
    },
    {
      title: "operayo: eine Firma auf ihrem eigenen KI-Stack",
      label: "In Betrieb",
      text: "Für operayo betreibe ich einen vollständigen KI-Stack. Im Kern stehen eine Wissensdatenbank, die das Firmenwissen an einem Ort hält, und eine Software Factory, in der KI-Agenten Software bauen.",
    },
    {
      href: EJET,
      title: "WAAS eJet: ein elektrisches Surfboard, vom Akku aufwärts",
      label: "Hardware, Firmware und Cloud",
      text: "Den Akku habe ich mitentwickelt, die Hauptplatine festgelegt und die Ladestationen samt Cloud-Plattform entworfen. Bei 8 kW unter den Füßen sind die Sicherheitsregeln fest programmiert, ohne KI.",
    },
    {
      href: LAUNDRY,
      title: "Industriewäscherei: 60 Millionen RFID-Scans pro Woche",
      label: "Sensorik und SAP",
      text: "Zwölf Millionen Wäschestücke, jedes etwa fünfmal pro Woche gescannt. Wenn ein Gerät dieselben Scans zweimal schickt, darf die Wäsche davon nicht mehr werden. Meine Plattform auf SAP BTP zählt sie nur einmal.",
    },
    {
      href: FINANCE,
      title: "Handelsfinanzierung auf SAP BTP",
      text: "Ich habe den Ablauf so entworfen, dass ein Prüfer jede Rechnung von der Ankaufsprüfung bis zur Auszahlung verfolgen kann.",
    },
    {
      href: TENNIS,
      title: "WTA: ein neues System, während die Tour weiterspielt",
      label: "Ranglisten und Preisgelder",
      text: "Montagmorgen musste die Rangliste stehen, auch während der Umstellung. Ich habe die Architektur für das neue System entworfen. Den Wechsel haben wir nach dem Turnierkalender geplant.",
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
      text: "Wie die Vektorsuche arbeitet und weshalb sie manchmal knapp danebenliegt.",
    },
    {
      href: CLEAN_CORE,
      title: "Ein großes SAP-System aufräumen",
      text: "Welche Eigenentwicklungen im SAP-System bleiben können und welche ich auf die SAP BTP verlagern würde.",
    },
  ],
  contact: "Schreiben Sie mir, was bei Ihnen auf dem Tisch liegt:",
};

export const home: Record<Lang, HomeContent> = { en, de };
