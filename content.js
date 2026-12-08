// Unica fonte dei contenuti, in inglese (en) e italiano (it). Le sezioni con array vuoto vengono nascoste.
// Fonti: profilo LinkedIn (PDF) e README/codice dei repository dei progetti. Nulla di inventato.
window.PORTFOLIO = {
  name: "Alessio Garifo",
  cv: "assets/Alessio_Garifo_CV.pdf", // ATS-friendly PDF built from cv/cv.html (node scripts/build-cv.js)
  links: {
    github: "https://github.com/alessiogarifo92",
    linkedin: "https://www.linkedin.com/in/alessio-garifo-a89697128/",
    email: "alessiogarifo92@gmail.com"
  },

  en: {
    ui: {
      about: "About", skills: "Skills", experience: "Experience", earlier: "Earlier career", projects: "Projects",
      education: "Education", certifications: "Certifications", languages: "Languages",
      cv: "Download CV (PDF)", fullscreen: "Full screen", closeDemo: "■ Close demo", demo: "Live demo",
      apk: "Download APK", code: "Code on GitHub", theme: "Theme", switchLang: "IT", switchLabel: "Leggi in italiano", contact: "Contact", builtWith: "Hand-built with HTML, CSS and JavaScript — no framework, no tracking."
    },
    role: "Full-Stack Software Developer",
    location: "Amsterdam, Netherlands",
    tagline: "PHP, Laravel and Vue.js: robust, maintainable web applications from concept to production on Google Cloud, with hands-on technical support and AI built into the workflow.",
    about: [
      "I'm a full-stack developer with 5 years of professional experience building scalable, maintainable web applications in PHP and JavaScript — Laravel and REST APIs on the backend, Vue.js on the frontend — and taking them from the first idea to production.",
      "Today at Flexpedia I evolve a large legacy business platform and work daily with Google Cloud. Development and support go hand in hand there: I reproduce issues, find the root cause, ship the fix and keep users and teammates in the loop.",
      "AI is part of how I work: coding assistants and agents speed up my development, and I design AI-powered features with the same care for reliability and performance as any other code."
    ],
    facts: [
      { icon: "pin", text: "Based in Amsterdam" },
      { icon: "briefcase", text: "Full Stack Developer at Flexpedia since 2024" },
      { icon: "clock", text: "5 years of professional development" },
      { icon: "spark", text: "Open to new opportunities", live: true }
    ],
    contact: {
      title: "Let's build something together",
      text: "Looking for a full-stack developer, someone to modernise an existing PHP application, strengthen technical support, or explore how AI can improve your product? I'd be glad to talk.",
      email: "Write me an email"
    },
    skills: [
      { icon: "server", title: "Backend", desc: "Laravel applications, REST APIs and database design that stay maintainable as they grow.", items: ["PHP", "Laravel", "Python", "FastAPI", "REST APIs", "Job queues", "Third-party integrations"] },
      { icon: "layout", title: "Frontend", desc: "Clean, component-based interfaces with Vue.js.", items: ["Vue.js", "JavaScript", "TypeScript", "HTML", "CSS / SASS", "Tailwind"] },
      { icon: "database", title: "Data", desc: "Schemas, queries and performance tuning.", items: ["MySQL", "PostgreSQL", "SQLite"] },
      { icon: "cloud", title: "Cloud & DevOps", desc: "From the repository to production on Google Cloud, Kubernetes and Linux servers.", items: ["Google Cloud Platform", "Kubernetes", "Helm", "Docker", "Cloudflare", "Linux / Ubuntu", "VMware vSphere", "GitHub Actions", "Git"] },
      { icon: "lifebuoy", title: "Support", desc: "Ticket triage, reproduction, root-cause analysis and clear communication.", items: ["Ticketing", "Incident resolution", "SLAs & escalation"] },
      { icon: "spark", title: "AI", desc: "AI assistants and agents in the daily workflow, AI-powered features in products.", items: ["Coding assistants & agents", "LLM agents with guardrails", "Evals & tracing", "Prompt & API design"] }
    ],
    experience: [
      {
        company: "Flexpedia", title: "Full Stack Developer", period: "Feb 2024 – present · Haarlem",
        summary: "Development and maintenance of a large legacy business application, delivering enhancements across frontend and backend while keeping the system stable and reliable.",
        bullets: [
          "Full-stack development and maintenance of a large legacy platform",
          "Managing support tickets and working directly with users to troubleshoot and resolve issues",
          "Monitoring and daily use of Google Cloud Platform (GCP)",
          "Developing and maintaining third-party integrations",
          "Contributing to the project's AI transition",
          "Driving continuous improvement, automation and process optimisation"
        ]
      },
      {
        company: "Massimi Sistemi", title: "Back End Developer", period: "Jun 2021 – Sep 2023 · Siena",
        bullets: [
          "Took part in the whole study, testing and implementation cycle for trust domains, leading to successful project completion and client satisfaction",
          "Built buffer systems to speed up database reads",
          "Found and fixed bugs in existing code, improving stability and performance",
          "Optimised existing code to cut load times and improve efficiency",
          "Wrote reusable, clean, readable code that made future changes easier"
        ]
      },
      {
        company: "Boolean Careers", title: "Full Stack Web Developer Trainee", period: "Sep 2020 – Mar 2021 · Milan",
        bullets: [
          "Intensive 6-month full-time bootcamp: theory in the morning, hands-on practice in the afternoon",
          "HTML, CSS/SASS, Bootstrap, JavaScript (jQuery, Vue.js), PHP & OOP, MySQL, Laravel"
        ]
      }
    ],
    earlier: [
      { period: "2013 – 2015", text: "GFT Technologies, Florence — Banking back-office clerk and customer care (AS400 applications, credit-card customer support)" },
      { period: "2015 – 2019", text: "Work experience abroad and in Italy: United Kingdom, Australia (vineyard team leader for a 6-person team), quality control, sales and hospitality" }
    ],
    projects: [
      {
        id: "invoice", name: "Invoice Agent", kind: "AI agent · Python · Kubernetes", featured: true,
        description: "An AI agent that checks supplier invoices before anyone pays them. It reads a PDF, matches it against purchase orders, contracts and vendor records, flags what looks wrong and proposes Approve, Clarify or Block. Deterministic rules come first, the agent can only raise the risk, and a person makes the final call. Built to show how to put an LLM in front of money safely.",
        highlights: [
          "Catches bank-detail swaps, duplicates, price and PO drift, and prompt injection hidden in the PDF (white or microscopic text, metadata)",
          "Bounded agent with read-only tools and at most 8 calls; a policy gate never lets it go below the rules' verdict",
          "Measured with evals: rules recall 1.0 on 11 anomaly types (63 invoices), 95.7% field extraction accuracy, 15/15 correct end-to-end actions with 0 fraud approved",
          "FastAPI + Postgres job queue (SKIP LOCKED, leases), SHA-256 hash-chained audit log, least-privilege DB roles, ETag concurrency",
          "Kubernetes track: Helm chart, API and worker as separate Deployments, Gateway API (Envoy), Pod Security restricted, default-deny NetworkPolicies, PDBs, eval CronJobs; kind install, kube-linter and trivy in CI",
          "Live demo at $0: Cloudflare Pages, Render, Neon and the Gemini free tier, traced with Langfuse; ruff, mypy strict, pytest, Vitest and Playwright"
        ],
        stack: ["Python 3.12", "FastAPI", "PostgreSQL", "SQLAlchemy", "Alembic", "Gemini", "Langfuse", "Vue 3", "TypeScript", "Docker", "Kubernetes", "Helm", "Gateway API", "GitHub Actions"],
        media: [
          { src: "assets/projects/ia-case.webp", alt: "Invoice Agent: case with a hidden instruction to the AI, how the action was set and the agent's reading" },
          { src: "assets/projects/ia-trace.webp", alt: "Invoice Agent: step-by-step trace of the agent's tool calls, tokens and cost" },
          { src: "assets/projects/ia-eval.webp", alt: "Invoice Agent: evaluation page with results per layer and per threat" },
          { src: "assets/projects/ia-audit.webp", alt: "Invoice Agent: human decision and verified hash-chained audit log" }
        ],
        url: "https://invoice-agent-54f.pages.dev",
        repo: "https://github.com/alessiogarifo92/invoice-agent",
        note: "All data is synthetic. Reading cases in the demo is public; uploads need a demo token (ask me)."
      },
      {
        id: "linkboard", name: "Linkboard", kind: "Kubernetes lab · Go · in progress",
        description: "A URL shortener with click statistics, built to learn Kubernetes one concept at a time. The app is deliberately simple and already cloud-native; the real work is the k8s/ folder, one week per topic, from a local kind cluster to Helm, GitOps and observability.",
        highlights: [
          "Three services: Go API, Go worker consuming clicks from a Redis queue, nginx frontend; PostgreSQL for links and counters",
          "Kubernetes-ready from day one: config from environment only, separate liveness and readiness, /version showing which pod answered, graceful shutdown on SIGTERM, distroless non-root images",
          "8-week plan: Deployments and rollbacks, Services and Ingress, ConfigMaps, Secrets and StatefulSets, probes and HPA, Helm and Argo CD, Prometheus, RBAC and NetworkPolicies, managed cluster with TLS",
          "Each week: short theory, hand-written manifests, breaking something on purpose, notes on what broke and why"
        ],
        stack: ["Go", "Kubernetes", "kind", "PostgreSQL", "Redis", "Docker", "Helm", "Argo CD", "Prometheus"],
        repo: "https://github.com/alessiogarifo92/linkboard"
      },
      {
        id: "drift", name: "Drift CI", kind: "Developer tool · GitHub Action + CLI",
        description: "Checks every pull request for docs and AI-agent context files (AGENTS.md, CLAUDE.md, .cursorrules, Copilot instructions) that still reference something the PR renamed or removed, and flags the exact lines before merge. In 2026 coding agents read those files as input, so a stale doc becomes a bug in generated code.",
        highlights: [
          "Detects broken references to file paths, npm scripts, Make targets, bins and environment variables",
          "Reports only drift introduced by the PR: references that worked in the base commit and point at nothing in the head",
          "Runs as a GitHub Action with a sticky PR comment, or as a CLI with text or JSON output; reads commits straight from git, so code never leaves CI",
          "Deterministic core, configurable via .drift-ci.yml, tested with Vitest on fixture repositories"
        ],
        stack: ["TypeScript", "Node.js", "GitHub Actions", "Git", "Vitest"],
        repo: "https://github.com/alessiogarifo92/drift-ci"
      },
      {
        id: "logic", name: "Logic Daily", kind: "Browser puzzle · Python engine",
        description: "A daily logic puzzle: guide each beam of light to its letter by placing mirrors. One new puzzle every day plus 500 extra puzzles in five levels, in Italian, English and Dutch. No account and no tracking.",
        highlights: [
          "Python engine (rules, solver, generator): every published puzzle is proven to have exactly one solution and the right difficulty",
          "Published puzzles are locked by SHA-256 hashes, with an erratum flow for revisions",
          "Framework-free TypeScript client, installable on the Home Screen; Playwright tests on Android and iPhone viewports",
          "Hosted on Cloudflare Pages with a preview URL for every branch"
        ],
        stack: ["Python 3.13", "uv", "TypeScript", "Vite", "Playwright", "Cloudflare Pages"],
        media: [
          { src: "assets/projects/ld-og.webp", alt: "Logic Daily: a puzzle with two beams and mirrors" }
        ],
        url: "https://logic-daily-cnp.pages.dev",
        note: "Code in a private repository: available on request."
      },
      {
        id: "spesa", name: "SpesaSmart NL", kind: "Full-stack web app (PWA)", featured: true,
        description: "Mobile-first app for supermarket offers in the Netherlands: it compares the same product across chains and turns a shopping list into the cheapest trip of 1, 2 or 3 stores, explaining every choice. In Dutch, English and Italian.",
        highlights: [
          "Next.js app plus a separate ingestion worker on BullMQ/Redis, sharing PostgreSQL through Prisma",
          "Typo-tolerant search by name, brand or EAN with Dutch, English and Italian synonyms; price per kg, litre or piece",
          "Product matching across chains and a route optimiser for 1-3 stores; shopping list tied to the device, no account",
          "Adapters for Albert Heijn, Jumbo, Dirk and Vomar tested against page snapshots and kept switched off; the demo runs on labelled demo data",
          "Admin panel with per-chain switches and a review queue; Vitest and Playwright tests"
        ],
        stack: ["Next.js 16", "React 19", "TypeScript", "PostgreSQL", "Prisma", "Redis", "BullMQ", "Vercel"],
        media: [
          { src: "assets/projects/ss-home.webp", alt: "SpesaSmart NL: weekly plan and offers ending today" },
          { src: "assets/projects/ss-compare.webp", alt: "SpesaSmart NL: price comparison of the same product across chains" },
          { src: "assets/projects/ss-route.webp", alt: "SpesaSmart NL: cheapest shopping trip across two stores" },
          { src: "assets/projects/ss-list.webp", alt: "SpesaSmart NL: shopping list" }
        ],
        url: "https://spesasmart-nl.vercel.app",
        repo: "https://github.com/alessiogarifo92/spesasmart-nl"
      },
      {
        id: "fiets", name: "Fiets Vandaag", kind: "PWA + serverless worker",
        description: "Bike or public transport today? A morning recommendation for cycling commuters in Dutch cities: it turns wind and rain into a decision for your own route, with a 1-10 bike score and an optional push notification before you leave.",
        highlights: [
          "Headwind, tailwind or crosswind computed against the route's bearing, hour by hour across the commute window",
          "Svelte 5 PWA, installable and working offline with the last result; a Cloudflare Worker on a cron trigger sends web push (iOS and Android)",
          "Privacy by design: addresses stay on the phone, only a ~1 km area reaches the server; D1 keeps only the push subscription, an approximate route and the notification time",
          "Pure TypeScript core, Vitest in Node and workerd, Playwright with an axe contrast check per screen; runs on the Workers free plan"
        ],
        stack: ["Svelte 5", "TypeScript", "Cloudflare Workers", "D1", "Web Push", "Open-Meteo", "Vitest", "Playwright"],
        media: [
          { src: "assets/projects/fv-today.webp", alt: "Fiets Vandaag: today's recommendation with rain and headwind chart" },
          { src: "assets/projects/fv-hours.webp", alt: "Fiets Vandaag: hour by hour wind and rain for the ride" },
          { src: "assets/projects/fv-setup.webp", alt: "Fiets Vandaag: route setup with address suggestions" },
          { src: "assets/projects/fv-offline.webp", alt: "Fiets Vandaag: offline result and morning notification toggle" }
        ],
        url: "https://fiets-vandaag.alessiogarifo92.workers.dev",
        repo: "https://github.com/alessiogarifo92/fiets-vandaag"
      }
    ],
    education: [
      { school: "Boolean", degree: "Full Stack Web Developer bootcamp (full time)", period: "2020 – 2021" },
      { school: "Wine & Spirit Education Trust", degree: "Certificate in Wine and Spirit Education", period: "2018 – 2019" },
      { school: "ISIS Gramsci-Keynes, Prato", degree: "Surveying / Geometric analysis", period: "2006 – 2011" }
    ],
    certifications: [],
    languages: [
      { code: "IT", name: "Italian", level: "Native" },
      { code: "EN", name: "English", level: "Professional working proficiency" }
    ]
  },

  it: {
    ui: {
      about: "Chi sono", skills: "Competenze", experience: "Esperienza", earlier: "Percorso precedente", projects: "Progetti",
      education: "Formazione", certifications: "Certificazioni", languages: "Lingue",
      cv: "Scarica CV (PDF, EN)", fullscreen: "Schermo intero", closeDemo: "■ Chiudi demo", demo: "Demo live",
      apk: "Scarica APK", code: "Codice su GitHub", theme: "Tema", switchLang: "EN", switchLabel: "Read in English", contact: "Contatti", builtWith: "Scritto a mano in HTML, CSS e JavaScript — nessun framework, nessun tracciamento."
    },
    role: "Full-Stack Software Developer",
    location: "Amsterdam, Paesi Bassi",
    tagline: "PHP, Laravel e Vue.js: applicazioni web robuste e manutenibili, dal concept alla produzione su Google Cloud, con supporto tecnico e AI integrata nel flusso di lavoro.",
    about: [
      "Sono uno sviluppatore full stack con 5 anni di esperienza professionale nella costruzione di applicazioni web scalabili e manutenibili in PHP e JavaScript — Laravel e REST API sul backend, Vue.js sul frontend — seguendole dall'idea iniziale alla produzione.",
      "Oggi in Flexpedia faccio evolvere una grande piattaforma di business legacy e lavoro ogni giorno con Google Cloud. Lì sviluppo e supporto vanno di pari passo: riproduco i problemi, trovo la causa, rilascio il fix e tengo aggiornati utenti e colleghi.",
      "L'AI fa parte del mio modo di lavorare: assistenti di coding e agenti accelerano lo sviluppo, e progetto funzionalità basate su AI con la stessa attenzione ad affidabilità e prestazioni di qualsiasi altro codice."
    ],
    facts: [
      { icon: "pin", text: "Vivo ad Amsterdam" },
      { icon: "briefcase", text: "Full Stack Developer in Flexpedia dal 2024" },
      { icon: "clock", text: "5 anni di sviluppo professionale" },
      { icon: "spark", text: "Aperto a nuove opportunità", live: true }
    ],
    contact: {
      title: "Costruiamo qualcosa insieme",
      text: "Cerchi uno sviluppatore full stack, qualcuno che modernizzi un'applicazione PHP esistente, rafforzi il supporto tecnico o esplori come l'AI può migliorare il tuo prodotto? Parliamone.",
      email: "Scrivimi un'email"
    },
    skills: [
      { icon: "server", title: "Backend", desc: "Applicazioni Laravel, REST API e database design che restano manutenibili mentre crescono.", items: ["PHP", "Laravel", "Python", "FastAPI", "REST API", "Code di job", "Integrazioni di terze parti"] },
      { icon: "layout", title: "Frontend", desc: "Interfacce pulite e a componenti con Vue.js.", items: ["Vue.js", "JavaScript", "TypeScript", "HTML", "CSS / SASS", "Tailwind"] },
      { icon: "database", title: "Dati", desc: "Schemi, query e ottimizzazione delle prestazioni.", items: ["MySQL", "PostgreSQL", "SQLite"] },
      { icon: "cloud", title: "Cloud & DevOps", desc: "Dal repository alla produzione su Google Cloud, Kubernetes e server Linux.", items: ["Google Cloud Platform", "Kubernetes", "Helm", "Docker", "Cloudflare", "Linux / Ubuntu", "VMware vSphere", "GitHub Actions", "Git"] },
      { icon: "lifebuoy", title: "Supporto", desc: "Triage dei ticket, riproduzione, analisi della causa e comunicazione chiara.", items: ["Ticketing", "Risoluzione incidenti", "SLA ed escalation"] },
      { icon: "spark", title: "AI", desc: "Assistenti e agenti AI nel lavoro quotidiano, funzionalità AI nei prodotti.", items: ["Assistenti di coding e agenti", "Agenti LLM con guardrail", "Eval e tracing", "Prompt e API design"] }
    ],
    experience: [
      {
        company: "Flexpedia", title: "Full Stack Developer", period: "Feb 2024 – oggi · Haarlem",
        summary: "Sviluppo e manutenzione di una grande applicazione di business legacy, con evoluzioni su frontend e backend garantendo stabilità e affidabilità del sistema.",
        bullets: [
          "Sviluppo e manutenzione full stack di una grande piattaforma legacy",
          "Gestione dei ticket di supporto e collaborazione diretta con gli utenti per diagnosi e risoluzione dei problemi",
          "Monitoraggio e uso quotidiano di Google Cloud Platform (GCP)",
          "Sviluppo e manutenzione di integrazioni con servizi di terze parti",
          "Contributo alla transizione AI del progetto",
          "Miglioramento continuo, automazione e ottimizzazione dei processi"
        ]
      },
      {
        company: "Massimi Sistemi", title: "Back End Developer", period: "Giu 2021 – Set 2023 · Siena",
        bullets: [
          "Partecipazione all'intero ciclo di studio, test e implementazione del codice per i trust domains, con completamento del progetto e soddisfazione del cliente",
          "Realizzazione di sistemi di buffer per velocizzare la lettura dei dati dal database",
          "Individuazione e correzione di bug nel codice esistente, con maggiore stabilità e prestazioni",
          "Ottimizzazione del codice per ridurre i tempi di caricamento e aumentare l'efficienza",
          "Codice riutilizzabile, pulito e leggibile, per semplificare le modifiche future"
        ]
      },
      {
        company: "Boolean Careers", title: "Full Stack Web Developer Trainee", period: "Set 2020 – Mar 2021 · Milano",
        bullets: [
          "Corso intensivo full time di 6 mesi: teoria al mattino e pratica nel pomeriggio",
          "HTML, CSS/SASS, Bootstrap, JavaScript (jQuery, Vue.js), PHP e OOP, MySQL, Laravel"
        ]
      }
    ],
    earlier: [
      { period: "2013 – 2015", text: "GFT Technologies, Firenze — Banking Back Office Clerk e Customer Care (applicazioni AS400, supporto clienti su carte di credito)" },
      { period: "2015 – 2019", text: "Esperienze di lavoro all'estero e in Italia: Regno Unito, Australia (team leader di 6 persone in vigneto), controllo qualità, vendita e ristorazione" }
    ],
    projects: [
      {
        id: "invoice", name: "Invoice Agent", kind: "Agente AI · Python · Kubernetes", featured: true,
        description: "Un agente AI che controlla le fatture dei fornitori prima che vengano pagate. Legge il PDF, lo confronta con ordini d'acquisto, contratti e anagrafica fornitori, segnala ciò che non torna e propone Approva, Chiarisci o Blocca. Prima vengono le regole deterministiche, l'agente può solo alzare il rischio e la decisione finale spetta a una persona. Nato per mostrare come mettere un LLM davanti a dei pagamenti in sicurezza.",
        highlights: [
          "Intercetta cambi di IBAN, duplicati, prezzi e importi oltre l'ordine, e prompt injection nascoste nel PDF (testo bianco o microscopico, metadati)",
          "Agente vincolato: strumenti di sola lettura e al massimo 8 chiamate; un policy gate non scende mai sotto il verdetto delle regole",
          "Misurato con eval: recall 1.0 delle regole su 11 tipi di anomalia (63 fatture), 95,7% di campi estratti correttamente, 15/15 azioni corrette end to end e 0 frodi approvate",
          "FastAPI + coda di job su Postgres (SKIP LOCKED, lease), audit log con catena di hash SHA-256, ruoli DB a privilegi minimi, concorrenza con ETag",
          "Percorso Kubernetes: chart Helm, API e worker in Deployment separati, Gateway API (Envoy), Pod Security restricted, NetworkPolicy default-deny, PDB, CronJob per le eval; installazione su kind, kube-linter e trivy in CI",
          "Demo live a costo zero: Cloudflare Pages, Render, Neon e il piano gratuito di Gemini, tracciata con Langfuse; ruff, mypy strict, pytest, Vitest e Playwright"
        ],
        stack: ["Python 3.12", "FastAPI", "PostgreSQL", "SQLAlchemy", "Alembic", "Gemini", "Langfuse", "Vue 3", "TypeScript", "Docker", "Kubernetes", "Helm", "Gateway API", "GitHub Actions"],
        media: [
          { src: "assets/projects/ia-case.webp", alt: "Invoice Agent: caso con istruzione nascosta all'AI, come è stata decisa l'azione e la lettura dell'agente" },
          { src: "assets/projects/ia-trace.webp", alt: "Invoice Agent: traccia passo passo delle chiamate dell'agente, token e costo" },
          { src: "assets/projects/ia-eval.webp", alt: "Invoice Agent: pagina delle eval con risultati per livello e per minaccia" },
          { src: "assets/projects/ia-audit.webp", alt: "Invoice Agent: decisione umana e audit log a catena di hash verificato" }
        ],
        url: "https://invoice-agent-54f.pages.dev",
        repo: "https://github.com/alessiogarifo92/invoice-agent",
        note: "Tutti i dati sono sintetici. Leggere i casi nella demo è libero; per caricare fatture serve un token demo (chiedimelo)."
      },
      {
        id: "linkboard", name: "Linkboard", kind: "Laboratorio Kubernetes · Go · in corso",
        description: "Un URL shortener con statistiche dei click, costruito per imparare Kubernetes un concetto alla volta. L'app è volutamente semplice e già cloud native; il lavoro vero sta nella cartella k8s/, una settimana per argomento, dal cluster kind locale fino a Helm, GitOps e osservabilità.",
        highlights: [
          "Tre servizi: API in Go, worker in Go che consuma i click da una coda Redis, frontend nginx; PostgreSQL per link e contatori",
          "Pronto per Kubernetes dal primo giorno: configurazione solo da variabili d'ambiente, liveness e readiness separate, /version che mostra quale pod ha risposto, arresto graceful su SIGTERM, immagini distroless non-root",
          "Piano di 8 settimane: Deployment e rollback, Service e Ingress, ConfigMap, Secret e StatefulSet, probe e HPA, Helm e Argo CD, Prometheus, RBAC e NetworkPolicy, cluster gestito con TLS",
          "Ogni settimana: teoria breve, manifest scritti a mano, rompere qualcosa di proposito, note su cosa si è rotto e perché"
        ],
        stack: ["Go", "Kubernetes", "kind", "PostgreSQL", "Redis", "Docker", "Helm", "Argo CD", "Prometheus"],
        repo: "https://github.com/alessiogarifo92/linkboard"
      },
      {
        id: "drift", name: "Drift CI", kind: "Strumento per sviluppatori · GitHub Action + CLI",
        description: "Controlla ogni pull request alla ricerca di documentazione e file di contesto per agenti AI (AGENTS.md, CLAUDE.md, .cursorrules, istruzioni di Copilot) che citano ancora qualcosa che la PR ha rinominato o rimosso, e segnala le righe esatte prima del merge. Nel 2026 gli agenti di coding leggono questi file come input: un documento obsoleto diventa un bug nel codice generato.",
        highlights: [
          "Rileva riferimenti rotti a percorsi di file, script npm, target Make, bin e variabili d'ambiente",
          "Segnala solo il drift introdotto dalla PR: riferimenti validi nel commit base che nel commit head non puntano più a nulla",
          "Gira come GitHub Action con un commento fisso sulla PR, o come CLI con output testo o JSON; legge i commit direttamente da git, il codice non lascia la CI",
          "Nucleo deterministico, configurabile con .drift-ci.yml, testato con Vitest su repository di fixture"
        ],
        stack: ["TypeScript", "Node.js", "GitHub Actions", "Git", "Vitest"],
        repo: "https://github.com/alessiogarifo92/drift-ci"
      },
      {
        id: "logic", name: "Logic Daily", kind: "Puzzle per browser · motore in Python",
        description: "Un puzzle di logica quotidiano: si guida ogni raggio di luce alla sua lettera piazzando specchi. Un nuovo puzzle ogni giorno più 500 puzzle extra in cinque livelli, in italiano, inglese e olandese. Nessun account e nessun tracciamento.",
        highlights: [
          "Motore in Python (regole, solutore, generatore): ogni puzzle pubblicato ha una sola soluzione dimostrata e la difficoltà giusta",
          "I puzzle pubblicati sono bloccati da hash SHA-256, con un flusso di errata per le correzioni",
          "Client TypeScript senza framework, installabile sulla Home; test Playwright su viewport Android e iPhone",
          "Ospitato su Cloudflare Pages, con un URL di anteprima per ogni branch"
        ],
        stack: ["Python 3.13", "uv", "TypeScript", "Vite", "Playwright", "Cloudflare Pages"],
        media: [
          { src: "assets/projects/ld-og.webp", alt: "Logic Daily: un puzzle con due raggi e specchi" }
        ],
        url: "https://logic-daily-cnp.pages.dev",
        note: "Codice in repository privato: disponibile su richiesta."
      },
      {
        id: "spesa", name: "SpesaSmart NL", kind: "Web app full stack (PWA)", featured: true,
        description: "App mobile-first per le offerte dei supermercati nei Paesi Bassi: confronta lo stesso prodotto tra catene e trasforma la lista della spesa nel giro più conveniente tra 1, 2 o 3 negozi, spiegando ogni scelta. In olandese, inglese e italiano.",
        highlights: [
          "App Next.js più un worker di raccolta separato su BullMQ/Redis, con PostgreSQL condiviso tramite Prisma",
          "Ricerca per nome, marca o EAN tollerante agli errori, con sinonimi in olandese, inglese e italiano; prezzo al kg, al litro o al pezzo",
          "Abbinamento dei prodotti tra catene e ottimizzatore del giro tra 1 e 3 negozi; lista legata al dispositivo, senza account",
          "Adapter per Albert Heijn, Jumbo, Dirk e Vomar testati su copie delle pagine e tenuti spenti; la demo usa dati demo etichettati",
          "Pannello admin con interruttori per catena e coda di revisione; test con Vitest e Playwright"
        ],
        stack: ["Next.js 16", "React 19", "TypeScript", "PostgreSQL", "Prisma", "Redis", "BullMQ", "Vercel"],
        media: [
          { src: "assets/projects/ss-home.webp", alt: "SpesaSmart NL: piano della settimana e offerte in scadenza" },
          { src: "assets/projects/ss-compare.webp", alt: "SpesaSmart NL: confronto prezzi dello stesso prodotto tra catene" },
          { src: "assets/projects/ss-route.webp", alt: "SpesaSmart NL: giro della spesa più conveniente tra due negozi" },
          { src: "assets/projects/ss-list.webp", alt: "SpesaSmart NL: lista della spesa" }
        ],
        url: "https://spesasmart-nl.vercel.app",
        repo: "https://github.com/alessiogarifo92/spesasmart-nl"
      },
      {
        id: "fiets", name: "Fiets Vandaag", kind: "PWA + worker serverless",
        description: "Oggi bici o mezzi pubblici? Una raccomandazione mattutina per chi va al lavoro in bici nelle città olandesi: trasforma vento e pioggia in una decisione sul proprio percorso, con un punteggio bici da 1 a 10 e una notifica push facoltativa prima di uscire.",
        highlights: [
          "Vento contrario, a favore o laterale calcolato sulla direzione del percorso, ora per ora nella finestra del tragitto",
          "PWA in Svelte 5, installabile e funzionante offline con l'ultimo risultato; un Cloudflare Worker con cron trigger invia le web push (iOS e Android)",
          "Privacy by design: gli indirizzi restano sul telefono, al server arriva solo un'area di ~1 km; D1 conserva solo l'iscrizione alle push, un percorso approssimato e l'orario della notifica",
          "Core in TypeScript puro, Vitest in Node e workerd, Playwright con controllo di contrasto axe per ogni schermata; gira sul piano gratuito di Workers"
        ],
        stack: ["Svelte 5", "TypeScript", "Cloudflare Workers", "D1", "Web Push", "Open-Meteo", "Vitest", "Playwright"],
        media: [
          { src: "assets/projects/fv-today.webp", alt: "Fiets Vandaag: raccomandazione del giorno con grafico di pioggia e vento contrario" },
          { src: "assets/projects/fv-hours.webp", alt: "Fiets Vandaag: vento e pioggia ora per ora sul percorso" },
          { src: "assets/projects/fv-setup.webp", alt: "Fiets Vandaag: impostazione del percorso con suggerimenti di indirizzo" },
          { src: "assets/projects/fv-offline.webp", alt: "Fiets Vandaag: risultato offline e interruttore della notifica mattutina" }
        ],
        url: "https://fiets-vandaag.alessiogarifo92.workers.dev",
        repo: "https://github.com/alessiogarifo92/fiets-vandaag"
      }
    ],
    education: [
      { school: "Boolean", degree: "Corso Full Stack Web Developer Full Time", period: "2020 – 2021" },
      { school: "Wine & Spirit Education Trust", degree: "Attestato Wine and Spirit Education", period: "2018 – 2019" },
      { school: "ISIS Gramsci-Keynes, Prato", degree: "Geometria / Analisi geometrica", period: "2006 – 2011" }
    ],
    certifications: [],
    languages: [
      { code: "IT", name: "Italiano", level: "Madrelingua" },
      { code: "EN", name: "Inglese", level: "Competenza professionale" }
    ]
  }
};
