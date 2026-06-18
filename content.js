/* ============================================================
   content.js — single source of truth, bilingual EN / FR
   Tool names / proper nouns stay language-neutral.
   ============================================================ */
window.CONTENT = {
  brand: "Adarsh Janumala",

  nav: [
    { id: "experience", en: "Experience", fr: "Expérience" },
    { id: "projects",   en: "Projects",   fr: "Projets" },
    { id: "skills",     en: "Skills",     fr: "Compétences" },
    { id: "about",      en: "About",      fr: "À propos" },
    { id: "contact",    en: "Contact",    fr: "Contact" },
  ],

  hero: {
    role: {
      en: "Data &amp; BI Analyst<br><span class='av'>Marketing Analytics &amp; AI</span>",
      fr: "Analyste Data &amp; BI<br><span class='av'>Marketing Analytics &amp; IA</span>",
    },
    loc: {
      en: "Based in Paris, France · Open to alternance",
      fr: "Basé à Paris, France · Ouvert à l'alternance",
    },
    scroll: { en: "Scroll", fr: "Défiler" },
  },

  intro: {
    kicker: { en: "Welcome", fr: "Bienvenue" },
    big: {
      en: "I turn <span class='accent'>data</span> into decisions that move the business",
      fr: "Je transforme la <span class='accent'>donnée</span> en décisions qui font avancer le business",
    },
    copy: {
      en: [
        "I'm a <strong>data &amp; BI analyst</strong> with close to two years of experience building dashboards, modelling data and pushing performance across B2B and B2C teams. Right now I'm finishing my MSc in Marketing Analytics &amp; Data Intelligence at Paris School of Business.",
        "I started out in engineering (B.Tech in Computer Science), so I don't just read the data. I understand the systems that produce it, and I can build the tools to capture it better.",
        "I like clean numbers. I like clear stories. And I really like it when a dashboard actually gets used.",
      ],
      fr: [
        "Je suis <strong>analyste data &amp; BI</strong> avec près de deux ans d'expérience à construire des dashboards, modéliser la donnée et pousser la performance dans des équipes B2B et B2C. Je termine en ce moment mon MSc en Marketing Analytics &amp; Data Intelligence à la Paris School of Business.",
        "J'ai commencé en ingénierie (B.Tech en Informatique), donc je ne me contente pas de lire la donnée. Je comprends les systèmes qui la produisent, et je sais construire les outils pour mieux la capter.",
        "J'aime les chiffres propres. J'aime les histoires claires. Et j'aime vraiment quand un dashboard est utilisé pour de bon.",
      ],
    },
  },

  services: {
    kicker: { en: "What I do", fr: "Ce que je fais" },
    title: {
      en: "Here's what I <span class='accent'>actually do</span>",
      fr: "Voilà ce que je <span class='accent'>fais vraiment</span>",
    },
    lead: {
      en: "I take messy data from a lot of different places and turn it into clear dashboards, models and recommendations people can act on.",
      fr: "Je prends de la donnée en vrac, venue de plein d'endroits, et j'en fais des dashboards, des modèles et des recommandations sur lesquels on peut agir.",
    },
    items: [
      {
        title: { en: "Data &amp; BI Dashboards", fr: "Dashboards Data &amp; BI" },
        desc: {
          en: "Interactive dashboards that track the KPIs leadership genuinely cares about, like sales, purchasing and supply chain. The kind used live in tenders and acquisition meetings.",
          fr: "Des dashboards interactifs qui suivent les KPIs qui comptent vraiment pour la direction, comme les ventes, les achats et la supply chain. Le genre qu'on utilise en direct en appel d'offres ou en réunion d'acquisition.",
        },
        chips: ["Power BI", "Tableau", "KPI design", "Reporting automation", "Data viz"],
      },
      {
        title: { en: "Marketing &amp; Web Analytics", fr: "Marketing &amp; Web Analytics" },
        desc: {
          en: "Reading behaviour across GA4, Hotjar, Clarity and Search Console to find where conversion leaks, then turning that into a prioritised list of things to fix.",
          fr: "Lire le comportement dans GA4, Hotjar, Clarity et Search Console pour trouver où la conversion fuit, puis en faire une liste d'actions priorisées.",
        },
        chips: ["GA4", "Adobe Analytics", "Hotjar", "SEO", "Conversion"],
      },
      {
        title: { en: "Data Modelling &amp; Prediction", fr: "Modélisation &amp; Prédiction" },
        desc: {
          en: "Going from raw transactions to forecasts with segmentation, regression and ML models that point straight at the real revenue levers.",
          fr: "Passer des transactions brutes aux prévisions, avec de la segmentation, de la régression et des modèles ML qui pointent directement les vrais leviers de revenus.",
        },
        chips: ["Python", "scikit-learn", "Pandas", "SQL", "Machine Learning"],
      },
      {
        title: { en: "AI &amp; Automation", fr: "IA &amp; Automatisation" },
        desc: {
          en: "Using generative AI, LLMs and prompt engineering to speed up the analysis and take the boring, repetitive parts of reporting off everyone's plate.",
          fr: "Utiliser l'IA générative, les LLM et le prompt engineering pour accélérer l'analyse et enlever à tout le monde les parties répétitives et pénibles du reporting.",
        },
        chips: ["LLM", "LangChain", "Prompt engineering", "ETL", "Automation"],
      },
    ],
  },

  experience: {
    kicker: { en: "Experience", fr: "Expérience" },
    title: { en: "Where I've <span class='accent'>worked</span>", fr: "Là où j'ai <span class='accent'>travaillé</span>" },
    items: [
      {
        company: "NoirGaze",
        img: "assets/work-noirgaze.png",
        meta: { en: "London, UK · 2026 · Internship", fr: "Londres, R-U · 2026 · Stage" },
        tagline: { en: "Luxury B2C fashion", fr: "Mode de luxe B2C" },
        role: { en: "SEO &amp; Digital Analyst", fr: "Analyste SEO &amp; Digital" },
        sub: {
          en: "I audited and tuned a luxury fashion site so it was healthier in search, faster to load and better at converting.",
          fr: "J'ai audité et optimisé un site de mode de luxe pour qu'il soit plus sain côté SEO, plus rapide à charger et meilleur en conversion.",
        },
        bullets: {
          en: [
            "Audited <b>500+ URLs</b> with Screaming Frog and Search Console to find technical issues, then sorted the fixes by impact.",
            "Pushed the page-speed score from <b>33 to 51</b> across 54 pages.",
            "Turned what Hotjar and Google Clarity showed about real behaviour into concrete things to change.",
          ],
          fr: [
            "Audit de <b>500+ URLs</b> avec Screaming Frog et Search Console pour repérer les problèmes techniques, puis tri des corrections par impact.",
            "Score de vitesse de chargement passé de <b>33 à 51</b> sur 54 pages.",
            "Ce que Hotjar et Google Clarity montraient du comportement réel, traduit en changements concrets.",
          ],
        },
        tags: ["SEO", "CRO", "GSC", "Luxury B2C"],
      },
      {
        company: "Vanasol",
        img: "assets/work-vanasol.png",
        meta: { en: "Hyderabad, India · 2024 to 2025 · Full-time", fr: "Hyderabad, Inde · 2024 à 2025 · CDI" },
        tagline: { en: "Data-focused startup", fr: "Startup orientée data" },
        role: { en: "Data &amp; Product Analyst", fr: "Analyste Data &amp; Produit" },
        sub: {
          en: "I ran the behaviour analytics and helped ship product end to end at a startup that lived on its data.",
          fr: "J'ai géré l'analytics comportemental et aidé à livrer le produit de bout en bout, dans une startup qui vivait de sa donnée.",
        },
        bullets: {
          en: [
            "Used GA4 and Python behaviour data across 3 product lines to decide what to build next, which lifted engagement by <b>15%</b>.",
            "Shipped <b>3 cross-platform mobile apps</b> in Flutter and Swift, all on time, with no critical bugs.",
            "Turned user feedback and market trends into dashboards that guided 3 cross-functional teams.",
          ],
          fr: [
            "Données comportementales GA4 et Python sur 3 lignes produits pour décider quoi construire ensuite, ce qui a fait monter l'engagement de <b>15%</b>.",
            "<b>3 apps mobiles cross-platform</b> livrées en Flutter et Swift, toutes dans les délais, sans bug critique.",
            "Retours utilisateurs et tendances marché transformés en dashboards qui guidaient 3 équipes transverses.",
          ],
        },
        tags: ["GA4", "Python", "Product", "Agile"],
      },
      {
        company: "Hyderabad Castings",
        img: "assets/work-castings.png",
        meta: { en: "Hyderabad, India · 2023 to 2024 · Internship", fr: "Hyderabad, Inde · 2023 à 2024 · Stage" },
        tagline: { en: "B2B manufacturing multinational", fr: "Multinationale manufacturière B2B" },
        role: { en: "BI Analyst", fr: "Analyste BI" },
        sub: {
          en: "I pulled scattered operational reporting into one place for a B2B manufacturing multinational.",
          fr: "J'ai rassemblé un reporting opérationnel éparpillé au même endroit, pour une multinationale manufacturière B2B.",
        },
        bullets: {
          en: [
            "Built Power BI and Tableau dashboards tracking <b>15+ KPIs</b> across sales, purchasing and supply chain for 50 B2B accounts.",
            "Cut reporting time by <b>30%</b> with automated visual reports that went straight into tenders and acquisitions.",
            "Tightened B2B sourcing and CRM across 50+ supplier accounts using quantitative market research.",
          ],
          fr: [
            "Dashboards Power BI et Tableau suivant <b>15+ KPIs</b> sur les ventes, les achats et la supply chain pour 50 comptes B2B.",
            "Temps de reporting réduit de <b>30%</b> grâce à des rapports visuels automatisés, utilisés directement en appels d'offres et acquisitions.",
            "Sourcing B2B et CRM resserrés sur 50+ comptes fournisseurs via des études de marché quantitatives.",
          ],
        },
        tags: ["Power BI", "KPI", "B2B", "CRM"],
      },
    ],
  },

  projects: {
    kicker: { en: "Projects", fr: "Projets" },
    title: { en: "Things I built <span class='accent'>on my own</span>", fr: "Ce que j'ai construit <span class='accent'>seul</span>" },
    lead: {
      en: "Side projects where I got to pick the dataset and chase the question I actually found interesting.",
      fr: "Des projets perso où je choisissais le jeu de données et la question qui m'intéressait vraiment.",
    },
    items: [
      {
        name: { en: "Superstore Sales Dashboard", fr: "Superstore Sales Dashboard" },
        img: "assets/proj-superstore.png",
        meta: { en: "Personal project · Tableau · SQL", fr: "Projet perso · Tableau · SQL" },
        tagline: { en: "Sales analytics", fr: "Analytics commercial" },
        sub: {
          en: "Mapping commercial performance to see exactly where the margin was leaking.",
          fr: "Cartographier la performance commerciale pour voir exactement où la marge fuyait.",
        },
        bullets: {
          en: [
            "Worked through <b>9,994 transactions</b> ($2.3M in revenue) with customer segmentation and geographic analysis.",
            "Found the underperforming zones to target for better margins.",
          ],
          fr: [
            "Analyse de <b>9 994 transactions</b> (2,3M$ de CA) avec segmentation client et analyse géographique.",
            "Identification des zones en sous-performance à cibler pour améliorer les marges.",
          ],
        },
        tags: ["Tableau", "SQL", "Data viz"],
      },
      {
        name: { en: "Black Friday Prediction", fr: "Prédiction Black Friday" },
        img: "assets/proj-blackfriday.png",
        meta: { en: "Personal project · Python · ML", fr: "Projet perso · Python · ML" },
        tagline: { en: "Predictive modelling", fr: "Modélisation prédictive" },
        sub: {
          en: "Modelling purchase volume to figure out what really drives revenue.",
          fr: "Modéliser le volume d'achat pour comprendre ce qui fait vraiment le revenu.",
        },
        bullets: {
          en: [
            "Modelled <b>550,000 transactions</b> with linear regression and demographic segmentation.",
            "Isolated the main revenue drivers for each customer segment.",
          ],
          fr: [
            "Modélisation de <b>550 000 transactions</b> par régression linéaire et segmentation démographique.",
            "Identification des principaux leviers de revenus pour chaque segment client.",
          ],
        },
        tags: ["Python", "scikit-learn", "Pandas", "ML"],
      },
    ],
  },

  skills: {
    kicker: { en: "Skills &amp; tools", fr: "Compétences &amp; outils" },
    title: { en: "The <span class='accent'>stack</span> I work with", fr: "La <span class='accent'>stack</span> que j'utilise" },
    cols: [
      {
        h: { en: "Data &amp; BI", fr: "Data &amp; BI" },
        items: [
          { nm: "Power BI", lvl: { en: "Advanced", fr: "Avancé" }, adv: true },
          { nm: "Tableau", lvl: { en: "Advanced", fr: "Avancé" }, adv: true },
          { nm: "SQL", lvl: { en: "Advanced", fr: "Avancé" }, adv: true },
          { nm: "Excel", lvl: { en: "Advanced", fr: "Avancé" }, adv: true },
          { nm: "GA4", lvl: { en: "", fr: "" } },
          { nm: "Google Data Studio", lvl: { en: "", fr: "" } },
          { nm: "Statistical analysis", lvl: { en: "", fr: "" } },
        ],
      },
      {
        h: { en: "Programming &amp; Data", fr: "Programmation &amp; Data" },
        items: [
          { nm: "Python", lvl: { en: "Advanced", fr: "Avancé" }, adv: true },
          { nm: "LangChain", lvl: { en: "", fr: "" } },
          { nm: "PostgreSQL", lvl: { en: "", fr: "" } },
          { nm: "MySQL", lvl: { en: "", fr: "" } },
          { nm: "Data modelling", lvl: { en: "", fr: "" } },
          { nm: "ETL", lvl: { en: "", fr: "" } },
          { nm: "Git / GitHub", lvl: { en: "", fr: "" } },
        ],
      },
      {
        h: { en: "Marketing &amp; AI", fr: "Marketing &amp; IA" },
        items: [
          { nm: "SEO", lvl: { en: "Advanced", fr: "Avancé" }, adv: true },
          { nm: "Adobe Analytics", lvl: { en: "", fr: "" } },
          { nm: "Content Square", lvl: { en: "", fr: "" } },
          { nm: "HubSpot / Brevo", lvl: { en: "CRM", fr: "CRM" } },
          { nm: "Generative AI", lvl: { en: "", fr: "" } },
          { nm: "Prompt engineering", lvl: { en: "", fr: "" } },
          { nm: "Agile / Scrum · JIRA", lvl: { en: "", fr: "" } },
        ],
      },
    ],
  },

  about: {
    kicker: { en: "Nice to meet you", fr: "Enchanté" },
    title: { en: "Beyond the <span class='accent'>dashboards</span>", fr: "Au-delà des <span class='accent'>dashboards</span>" },
    facts: [
      { k: { en: "Based in", fr: "Basé à" }, v: { en: "Paris, France, and open to relocation", fr: "Paris, France, et ouvert à la mobilité" } },
      { k: { en: "Languages", fr: "Langues" }, v: { en: "English (C1, IELTS 7.0), French (B2), Hindi &amp; Telugu (native), Japanese (basics)", fr: "Anglais (C1, IELTS 7.0), Français (B2), Hindi &amp; Telugu (natif), Japonais (notions)" } },
      { k: { en: "Studies", fr: "Études" }, v: { en: "MSc Marketing Analytics &amp; Data Intelligence (PSB) and B.Tech Computer Science (First Class Honours)", fr: "MSc Marketing Analytics &amp; Data Intelligence (PSB) et B.Tech Informatique (Mention Très Bien)" } },
      { k: { en: "Looking for", fr: "Je cherche" }, v: { en: "A 1 to 2 year alternance from Sept or Oct 2026, 4 days company and 1 day school", fr: "Une alternance d'1 à 2 ans dès sept ou oct 2026, 4j entreprise et 1j école" } },
      { k: { en: "Off the clock", fr: "En dehors" }, v: { en: "Table tennis, running, and the occasional agentic-AI rabbit hole", fr: "Tennis de table, course à pied, et quelques plongées dans l'IA agentique" } },
      { k: { en: "Certifications", fr: "Certifications" }, v: { en: "Google Analytics, plus SQL (Advanced) &amp; Python on HackerRank", fr: "Google Analytics, plus SQL (Avancé) &amp; Python sur HackerRank" } },
    ],
    bio: {
      en: [
        "I'm curious about how things work. Products, systems, and the messy data they leave behind. That's how someone with an engineering degree ended up hooked on marketing analytics.",
        "My favourite moment is when a tangle of spreadsheets finally turns into one clean chart that answers the question people have been asking for weeks.",
      ],
      fr: [
        "Je suis curieux de comprendre comment les choses marchent. Les produits, les systèmes, et la donnée brouillonne qu'ils laissent derrière eux. C'est comme ça qu'un diplômé d'ingénierie a fini accro au marketing analytics.",
        "Mon moment préféré, c'est quand un fouillis de tableurs devient enfin un graphique propre qui répond à la question qu'on se pose depuis des semaines.",
      ],
    },
    traitsLabel: { en: "How colleagues describe me", fr: "Comment mes collègues me décrivent" },
    traits: {
      en: ["Collaborative", "Curious", "Rigorous", "Adaptable", "Critical thinker", "B2B &amp; B2C"],
      fr: ["Collaboratif", "Curieux", "Rigoureux", "Adaptable", "Esprit critique", "B2B &amp; B2C"],
    },
    photoCap: { en: "Drop your photo here", fr: "Déposez votre photo ici" },
  },

  principles: {
    kicker: { en: "How I work", fr: "Ma façon de travailler" },
    title: { en: "What I <span class='accent'>stand for</span>", fr: "Ce que je <span class='accent'>défends</span>" },
    items: [
      {
        h: { en: "Clarity over complexity", fr: "Clarté avant complexité" },
        p: { en: "A dashboard nobody understands is just decoration. I keep stripping the data back until the decision is obvious.", fr: "Un dashboard que personne ne comprend n'est que décoration. Je simplifie la donnée jusqu'à ce que la décision soit évidente." },
      },
      {
        h: { en: "Decisions, not just charts", fr: "Des décisions, pas des graphiques" },
        p: { en: "Every analysis should end with a recommendation. If it doesn't change what someone does, it wasn't finished.", fr: "Chaque analyse doit finir par une recommandation. Si elle ne change rien à ce que fait quelqu'un, elle n'est pas terminée." },
      },
      {
        h: { en: "Understand the system", fr: "Comprendre le système" },
        p: { en: "Coming from engineering, I read the whole pipeline, not just the output. So I can build the tools to capture data better.", fr: "Venant de l'ingénierie, je lis tout le pipeline, pas juste le résultat. Du coup je peux construire les outils pour mieux capter la donnée." },
      },
      {
        h: { en: "Honest numbers", fr: "Des chiffres honnêtes" },
        p: { en: "I'd rather show an uncomfortable truth than a flattering vanity metric. Trust is the whole job.", fr: "Je préfère montrer une vérité inconfortable qu'une vanity metric flatteuse. La confiance, c'est tout le métier." },
        feat: true,
      },
    ],
  },

  looking: {
    kicker: { en: "What I'm looking for", fr: "Ce que je cherche" },
    title: { en: "The right <span class='accent'>fit</span> matters", fr: "Le bon <span class='accent'>fit</span> compte" },
    rows: [
      {
        h: { en: "An alternance that matters", fr: "Une alternance qui compte" },
        p: { en: "A 1 to 2 year work-study from Sept 2026 (4 days company, 1 day school) where I own real data problems instead of just pulling numbers.", fr: "Une alternance d'1 à 2 ans dès sept 2026 (4j entreprise, 1j école) où je porte de vrais sujets data plutôt que de juste sortir des chiffres." },
      },
      {
        h: { en: "Data-driven teams", fr: "Des équipes data-driven" },
        p: { en: "Teams that decide from evidence and actually measure impact, whether that's marketing, BI or business analytics.", fr: "Des équipes qui décident à partir de preuves et mesurent vraiment l'impact, que ce soit en marketing, en BI ou en business analytics." },
      },
      {
        h: { en: "Room to build", fr: "De la place pour construire" },
        p: { en: "Somewhere I can go end to end, from raw data to dashboard to the strategy presentation, all in one flow.", fr: "Un endroit où je peux aller de bout en bout, de la donnée brute au dashboard jusqu'à la présentation stratégique, le tout d'un seul flux." },
      },
      {
        h: { en: "Hard problems", fr: "Des problèmes complexes" },
        p: { en: "B2B, B2C, e-commerce, industry, it doesn't matter. The messier the data, the more interesting the work.", fr: "B2B, B2C, e-commerce, industrie, peu importe. Plus la donnée est complexe, plus le travail est intéressant." },
      },
    ],
  },

  contact: {
    kicker: { en: "Contact", fr: "Contact" },
    big: { en: "Let's<br>connect", fr: "Connectons-<br>nous" },
    links: [
      { k: { en: "Email", fr: "Email" }, v: "janumalaadarshvardhan@gmail.com", href: "mailto:janumalaadarshvardhan@gmail.com" },
      { k: "LinkedIn", v: "/in/adarshvardhanj", href: "https://www.linkedin.com/in/adarshvardhanj/" },
      { k: "GitHub", v: "/adarshv08", href: "https://github.com/adarshv08" },
      { k: { en: "Phone", fr: "Téléphone" }, v: "+33 7 59 48 65 81", href: "tel:+33759486581" },
    ],
    cv: { en: "Download CV", fr: "Télécharger le CV" },
  },
};
