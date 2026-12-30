export type Lang = "en" | "de";

type Entry = { title: string; text: string; href?: string; label?: string };

export type HomeContent = {
  metaTitle: string;
  metaDescription: string;
  ogImagePath: string;
  ogImageAlt: string;
  headline: string;
  clients: string;
  intro: string;
  offerTitle: string;
  claim: string;
  // the last step is optional and drawn differently
  offerSteps: { title: string; note?: string; text: string }[];
  offerCta: string;
  offerShort: string;
  offerSubject: string;
  outcomesTitle: string;
  outcomes: { title: string; text: string }[];
  whyTitle: string;
  why: string;
  skills: Entry[];
  referencesTitle: string;
  references: { name: string; href?: string }[];
  moreTitle: string;
  workTitle: string;
  work: Entry[];
  blogTitle: string;
  blogAll: string;
  helpTitle: string;
  help: Entry[];
  contact: string;
};

const MERCEDES = "/blog/mercedes-plm-ai-integration-architecture";
const german = (path: string) => `/de${path}`;
const SHELL = "/blog/shell-eta-exchange";
const EJET = "/blog/waas-ejet-connected-platform";
const LAUNDRY = "/blog/bardusch-rfid-laundry-platform";
const TENNIS = "/blog/wta-baseline-modernization";
const TENNIS_AI = "/blog/wta-tennis-analytics";
const SAILING = "/blog/sap-sailing-analytics";
const FINANCE = "/blog/liquidity-hub-trade-finance-platform";

const en: HomeContent = {
  metaTitle: "AI project reviews and implementation support | Simon Pamies",
  metaDescription: "I review AI proposals and projects already under way. Two hours for 240 euros plus VAT. You get my recommendation on one page within two days.",
  ogImagePath: "/images/og.png",
  ogImageAlt: "Simon Pamies: I check your AI project. If it holds up, I stay until it runs.",
  headline: "I check your AI project. If it holds up, I stay until it runs.",
  clients: "Simon Pamies, AI advisor and cloud architect. 20+ years in software, hardware and data.",
  intro: "You are about to spend money on AI and cannot tell whether it will take any work off your hands. Or the project is already running, and the work still lands on the same people as before. I have seen many of these projects and can tell you whether yours will work out.",
  offerTitle: "The offer",
  claim: "The question is always where AI takes work off your hands, and where it does not.",
  offerSteps: [
    { title: "Set a date", text: "We meet by video. If you are in or near Gütersloh, I can come to your office." },
    {
      title: "The first two hours",
      note: "240 euros flat, plus VAT",
      text: "We go through real cases and look at your systems and data.",
    },
    {
      title: "At the end of the meeting",
      text: "You have my first assessment: whether I would sign, renegotiate, try it on a smaller scale or walk away. If the project is already running: carry on, change course or stop.",
    },
    {
      title: "Within two days",
      text: "The same recommendation worked out on one page, with what I would do first. You can forward it as it is.",
    },
    {
      title: "Optional: I stay on",
      text: "If I recommend going ahead, I can work with you from the first test through to production. I quote a separate fixed price for that work up front.",
    },
  ],
  outcomesTitle: "Three ways the first two hours can end",
  outcomes: [
    {
      title: "Full speed ahead with AI, because it makes sense",
      text: "In a medical practice the AI listens during the visit and drafts the doctor's letter, on a computer at the practice. A doctor reads every letter. On average a letter now takes one minute.",
    },
    {
      title: "A mix of AI and a better process",
      text: "AI takes over part of the work. The rest gets easier because the process changes.",
    },
    {
      title: "No AI, because another way is much simpler",
      text: "A vendor wanted to sort support tickets with a language model. I read the tickets first. Three fields and a dropdown did the job.",
    },
  ],
  offerCta: "Request a meeting",
  offerShort: "Two hours, 240 euros flat, plus VAT",
  offerSubject: "Check my AI project",
  whyTitle: "Why me",
  why: "I build AI systems, and I enjoy it. I have been building software for more than 20 years, and I work with the latest models and technologies every day.",
  skills: [
    { title: "AI architecture and agents", text: "The AI approach at Mercedes-Benz, the software factory at operayo." },
    { title: "Local AI on your own hardware", text: "Set up for a medical practice, without sending data to the cloud." },
  ],
  referencesTitle: "Some companies I work for, or have worked for",
  references: [
    { name: "Mercedes-Benz", href: MERCEDES },
    { name: "SAP", href: SAILING },
    { name: "Shell", href: SHELL },
    { name: "WTA Tour", href: TENNIS },
    { name: "Miele" },
  ],
  moreTitle: "Projects and blog",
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
    {
      href: TENNIS_AI,
      title: "WTA: who could still reach the Finals",
      label: "Analytics",
      text: "Years before ChatGPT: the model took the remaining tournaments, the points still on offer and each player's form, and showed who could still reach the WTA Finals.",
    },
  ],
  blogTitle: "Blog",
  blogAll: "All posts and project reports",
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
  contact: "Send a few lines about your project to",
};

const de: HomeContent = {
  metaTitle: "KI-Beratung in Gütersloh: KI-Projekt prüfen und begleiten | Simon Pamies",
  metaDescription: "Ich prüfe Ihr geplantes oder laufendes KI-Projekt. Zwei Stunden für 240 Euro pauschal zzgl. MwSt. Innerhalb von zwei Tagen bekommen Sie meine Empfehlung auf einer Seite.",
  ogImagePath: "/images/og-de.png",
  ogImageAlt: "Simon Pamies: Ich prüfe Ihr KI-Projekt. Wenn es trägt, bleibe ich, bis es läuft.",
  headline: "Ich prüfe Ihr KI-Projekt. Wenn es trägt, bleibe ich, bis es läuft.",
  clients: "Simon Pamies, KI-Berater und Cloud-Architekt. Über 20 Jahre Software, Hardware und Daten.",
  intro: "Sie sollen Geld für KI ausgeben und können nicht einschätzen, ob sie Ihnen am Ende Arbeit abnimmt. Oder das Projekt läuft schon, und die Arbeit bleibt trotzdem an denselben Leuten hängen. Ich habe viele solcher Projekte gesehen und kann Ihnen sagen, ob Ihres aufgeht.",
  offerTitle: "Das Angebot",
  claim: "Die Frage ist immer, wo KI Ihnen Arbeit abnimmt und wo nicht.",
  offerSteps: [
    { title: "Termin festlegen", text: "Wir sprechen per Video. Im Raum Gütersloh komme ich auch zu Ihnen." },
    {
      title: "Die ersten zwei Stunden",
      note: "240 Euro pauschal, zzgl. MwSt.",
      text: "Wir gehen echte Vorgänge durch und sehen uns Ihre Systeme und Daten an.",
    },
    {
      title: "Am Ende des Gesprächs",
      text: "Sie haben meine erste Einschätzung: ob ich unterschreiben, nachverhandeln, kleiner testen oder es lassen würde. Läuft das Projekt schon: weitermachen, umbauen oder aufhören.",
    },
    {
      title: "Innerhalb von zwei Tagen",
      text: "Dieselbe Empfehlung ausgearbeitet auf einer Seite, mit dem, was ich als Erstes tun würde. Sie können sie weitergeben.",
    },
    {
      title: "Optional: Begleitung",
      text: "Wenn ich Ihnen zu dem Projekt rate, begleite ich Sie auf Wunsch vom ersten Test bis in den Betrieb. Für diese Arbeit nenne ich Ihnen vorab einen eigenen Festpreis.",
    },
  ],
  outcomesTitle: "Drei mögliche Ergebnisse der ersten zwei Stunden",
  outcomes: [
    {
      title: "Volle KI-Kraft voraus, weil sinnvoll",
      text: "In einer Arztpraxis hört die KI in der Sprechstunde zu und schreibt den Entwurf des Arztbriefs, auf einem Rechner in der Praxis. Eine Ärztin oder ein Arzt liest jeden Brief. Im Schnitt dauert ein Brief noch eine Minute.",
    },
    {
      title: "Mischung aus KI und Prozessoptimierung",
      text: "KI übernimmt einen Teil der Arbeit. Der Rest wird leichter, weil sich der Ablauf ändert.",
    },
    {
      title: "Keine KI, weil es anders viel einfacher geht",
      text: "Ein Anbieter wollte Support-Tickets mit einem Sprachmodell sortieren. Ich habe zuerst die Tickets gelesen. Drei Felder und eine Auswahlliste haben gereicht.",
    },
  ],
  offerCta: "Termin anfragen",
  offerShort: "Zwei Stunden, 240 Euro pauschal, zzgl. MwSt.",
  offerSubject: "KI-Projekt prüfen",
  whyTitle: "Warum ich",
  why: "Ich baue KI-Systeme, und ich baue sie gern. Seit über 20 Jahren entwickle ich Software, und mit den neuesten Modellen und Technologien arbeite ich jeden Tag.",
  skills: [
    { title: "KI-Architektur und Agenten", text: "Der KI-Ansatz bei Mercedes-Benz, die Software Factory bei operayo." },
    { title: "Lokale KI auf eigener Hardware", text: "Für eine Arztpraxis eingerichtet, ohne Daten in die Cloud zu schicken." },
  ],
  referencesTitle: "Einige Unternehmen, für die ich arbeite oder gearbeitet habe",
  references: [
    { name: "Mercedes-Benz", href: german(MERCEDES) },
    { name: "SAP", href: german(SAILING) },
    { name: "Shell", href: german(SHELL) },
    { name: "WTA Tour", href: german(TENNIS) },
    { name: "Miele" },
  ],
  moreTitle: "Projekte und Blog",
  workTitle: "Ausgewählte Projekte",
  work: [
    {
      href: german(MERCEDES),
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
      href: german(EJET),
      title: "WAAS eJet: ein elektrisches Surfboard, vom Akku aufwärts",
      label: "Hardware, Firmware und Cloud",
      text: "Den Akku habe ich mitentwickelt, die Hauptplatine festgelegt und die Ladestationen samt Cloud-Plattform entworfen. Bei 8 kW unter den Füßen sind die Sicherheitsregeln fest programmiert, ohne KI.",
    },
    {
      href: german(LAUNDRY),
      title: "Industriewäscherei: 60 Millionen RFID-Scans pro Woche",
      label: "Sensorik und SAP",
      text: "Zwölf Millionen Wäschestücke, jedes etwa fünfmal pro Woche gescannt. Wenn ein Gerät dieselben Scans zweimal schickt, darf die Wäsche davon nicht mehr werden. Meine Plattform auf SAP BTP zählt sie nur einmal.",
    },
    {
      href: german(FINANCE),
      title: "Handelsfinanzierung auf SAP BTP",
      text: "Ich habe den Ablauf so entworfen, dass ein Prüfer jede Rechnung von der Ankaufsprüfung bis zur Auszahlung verfolgen kann.",
    },
    {
      href: german(TENNIS),
      title: "WTA: ein neues System, während die Tour weiterspielt",
      label: "Ranglisten und Preisgelder",
      text: "Montagmorgen musste die Rangliste stehen, auch während der Umstellung. Ich habe die Architektur für das neue System entworfen. Den Wechsel haben wir nach dem Turnierkalender geplant.",
    },
    {
      href: german(TENNIS_AI),
      title: "WTA: wer die Finals noch erreichen konnte",
      label: "Analytics",
      text: "Jahre vor ChatGPT: Das Modell rechnete mit dem verbleibenden Spielplan, den Punkten, die es noch zu holen gab, und der Form der Spielerinnen. So zeigte es, wer die WTA Finals noch erreichen konnte.",
    },
  ],
  blogTitle: "Blog",
  blogAll: "Alle Beiträge und Projektberichte",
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
  contact: "Schreiben Sie mir, was bei Ihnen auf dem Tisch liegt:",
};

export const home: Record<Lang, HomeContent> = { en, de };
