import type { SiteContent } from "../types";

const en: SiteContent = {
  meta: {
    siteName: "Coalliancex",
    tagline: "Value in motion",
    signature: "European standards. Global reach.",
    description:
      "Coalliancex is a European-rooted international trading, holding and investment group, built to connect markets, partners and capital across borders for the long term.",
    pages: {
      home: {
        title: "International Trading & Investment Group",
        description:
          "A European-rooted international trading, holding and investment group, built to connect markets, partners and capital across borders for the long term.",
      },
      about: {
        title: "About Us: A European-Rooted Trading Group",
        description:
          "A European-rooted group with a global horizon: international trading, holdings and investment under one long-term philosophy.",
      },
      trade: {
        title: "International Trade Lines",
        description:
          "International trade structured to European standards: food, medical, electronic components and LARP & historical goods, from sourcing to distribution.",
      },
      sustainability: {
        title: "Green Transition & Sustainable Trade",
        description:
          "The Green Transition: Coalliancex's strategic focus on sustainable materials, clean technologies, resource-efficient products and lower-impact supply chains.",
      },
      portfolio: {
        title: "Portfolio & Investment Approach",
        description:
          "How Coalliancex is built to invest: patient capital, strategic alignment and governance first, across six sectors of strategic interest.",
      },
      presence: {
        title: "Trade Corridors: Europe, Gulf, India & Africa",
        description:
          "Europe at the core, with strategic corridors to the Gulf, India and Africa. Coalliancex is built around corridors, not single markets.",
      },
      partnerships: {
        title: "Trade & Investment Partnerships",
        description:
          "Partnership models for producers, distributors, corporates, institutions and co-investors whose standards and horizon match Coalliancex's own.",
      },
      contact: {
        title: "Contact Us",
        description: 
          "Contact Coalliancex, the European-rooted international trading and investment group, about partnership, investment, corporate and general inquiries.",
      },
      privacy: {
        title: "Privacy notice",
        description: "How information submitted through the Coalliancex website is handled.",
      },
      legal: {
        title: "Legal notice",
        description: "The operator of the Coalliancex website and the terms on which its content is published.",
      },
      terms: {
        title: "Terms of use",
        description: "The conditions that apply to the use of the Coalliancex website.",
      },
      cookies: {
        title: "Cookie policy",
        description: "The cookies the Coalliancex website sets and why: one language preference, no tracking.",
      },
    },
    /** Search titles for the trade line pages (/trade/[slug]). */
    tradeTitles: {
      food: "Food Trade & Sourcing",
      medical: "Medical Supply Trade",
      electronics: "Electronic Components Trade",
      larp: "LARP & Historical Goods Trade",
    },
  },

  nav: {
    labels: {
      home: "Home",
      about: "About",
      trade: "Trade",
      sustainability: "Sustainability",
      portfolio: "Portfolio",
      presence: "Global Presence",
      partnerships: "Partnerships",
      contact: "Contact",
      privacy: "Privacy",
      legal: "Legal notice",
      terms: "Terms of use",
      cookies: "Cookie policy",
    },
    cta: "Start a conversation",
    menu: "Menu",
    close: "Close menu",
    language: "Language",
    skipToContent: "Skip to content",
    primaryLabel: "Primary",
    theme: {
      button: "Theme",
      design: "Design",
      designs: {
        freight: { label: "Freight", note: "The new site" },
        classic: { label: "Classic", note: "The first site" },
      },
      colour: "Colour",
      palettes: { original: "Original", teal: "Teal", cobalt: "Cobalt", navy: "Navy" },
      hero: "Home page",
      heroes: { day: "Day", night: "Night", motion: "Motion", video: "Video" },
      logo: "Logo",
      logoCurrent: "Current",
      background: "Hero background",
      backgrounds: { film: "3D film", original: "First film", reel: "Stock reel", "ship-sea": "Ship at sea", "ship-deck": "Container ship", harbour: "Harbour at dusk", cranes: "Cranes at dawn" },
      guide: "Watch the guide",
      guideNote: "Every option in this menu, in under two minutes",
      guideClose: "Close the guide",
      guideReview: "Go to the review page",
    },
  },

  common: {
    readMore: "Read more",
    breadcrumbHome: "Home",
    breadcrumb: "Breadcrumb",
    status: { core: "Core business area", strategic: "Strategic focus" },
    marketsFootnote: "Markets of focus indicate strategic orientation. They do not denote offices or subsidiaries.",
    comingSoon: "To be published",
    scroll: "Scroll",
    backToTop: "Back to top",
    viewAll: "View all",
  },

  home: {
    hero: {
      signature: "Value in Motion.",
      title: "International trade, holdings and investment, rooted in Europe.",
      accent: ["motion"],
      intro:
        "Coalliancex is a European-rooted group built to connect markets, partners and capital across borders, to institutional standards and for the long term.",
      primaryCta: "Discover the group",
      secondaryCta: "Partner with Coalliancex",
      panelTitle: "Direct inquiries",
      panelIntro: "Every conversation with Coalliancex starts with a clear mandate. Choose the route that fits yours.",
      modes: { sea: "Sea", air: "Air", land: "Land", connected: "Connected" },
      scroll: "Scroll",
      pause: "Pause background video",
      play: "Play background video",
    },
    who: {
      eyebrow: "Who we are",
      statement:
        "Coalliancex is an international trading, holding and investment group. European in origin and in standards, global in outlook, it is built to connect producers, markets and capital.",
      pillars: [
        {
          title: "Trading",
          text: "Cross-border trade and import and export, structured with the discipline of European standards.",
        },
        {
          title: "Holdings",
          text: "A holding structure designed for ownership, stewardship and long-term alignment with partners.",
        },
        {
          title: "Investment",
          text: "Capital for sectors where trade, infrastructure and growth meet.",
        },
      ],
      link: "About the group",
    },
    motion: {
      eyebrow: "What we do",
      title: "Moving value across sea, air and land.",
      accent: ["value"],
      chapters: [
        {
          mode: "Sea",
          division: "trade",
          title: "International Trade & EXIM",
          text: "Sourcing, import and export across borders, designed to be structured, documented and executed to European standards.",
        },
        {
          mode: "Air",
          division: "logistics",
          title: "Logistics",
          text: "Movement coordinated across sea, air and land, planned around reliability, compliance and the realities of each corridor.",
        },
        {
          mode: "Land",
          division: "distribution",
          title: "Distribution",
          text: "Routes to market, designed to connect supply with demand across markets of focus.",
        },
        {
          mode: "Connected",
          division: "holdings",
          title: "Holdings, Investment & Capital",
          text: "Long-term ownership and patient capital, designed to bind the platform together and compound value across cycles and across borders.",
        },
      ],
      link: "Explore our businesses",
    },
    trade: {
      eyebrow: "Trade",
      title: "Trade lines of strategic focus.",
      accent: ["strategic"],
      intro:
        "Specialist trade lines, each approached deliberately, with qualified partners and on its own merits.",
      link: "Explore trade",
      greenLabel: "Sustainable products and technologies",
      word: "Trade lines",
    },
    green: {
      eyebrow: "Coalliancex Green",
      title: "The Green Transition",
      subtitle: "Coalliancex Green: trading the products and technologies shaping a more resource-efficient world.",
      body: [
        "Coalliancex is expanding its trading and investment activities across sustainable materials, clean technologies, resource-efficient products and lower-impact supply chains.",
        "From recycled materials and sustainable packaging to clean-energy infrastructure and green logistics, we connect emerging opportunities with international markets.",
      ],
      primaryCta: "Explore Coalliancex Green",
      secondaryCta: "Partner with us",
      stages: [
        "Solar energy",
        "Clean technology",
        "Recycled materials",
        "Sustainable packaging",
        "Electric mobility",
        "Green logistics",
        "Global distribution",
      ],
      stagesLabel: "Ecosystem stages",
      tourPause: "Pause tour",
      tourPlay: "Play tour",
      pillarsEyebrow: "Business pillars",
      explore: "Explore",
      flowLabel: "The Coalliancex model",
      flow: ["Source", "Trade", "Distribute", "Invest"],
      statement: "Commerce for a changing world.",
      statementText:
        "Coalliancex Green represents our focus on sustainable products, technologies and opportunities that can move through global markets.",
      statementCta: "Discuss a partnership",
      note: "Coalliancex Green is a strategic area of trading and investment development.",
    },
    reach: {
      eyebrow: "Global reach",
      title: "Europe at the core. Corridors beyond.",
      accent: ["core."],
      intro:
        "Coalliancex is shaped by European standards and oriented towards the corridors that connect Europe with the Middle East, India and Africa.",
      footnote: "Markets of focus indicate strategic orientation. They do not denote offices or subsidiaries.",
      link: "View global presence",
      legend: { focus: "Market of focus", corridor: "Illustrative corridor" },
    },
    capital: {
      eyebrow: "Investments & holdings",
      title: "Patient capital, held with purpose.",
      accent: ["purpose."],
      intro:
        "Coalliancex is built to invest with patience and conviction, not on a fund clock. Capital is meant to go where it strengthens the platform, and to be held for as long as it creates value.",
      principles: [
        {
          title: "Long horizon",
          text: "We aim to build, not merely to allocate, and to measure outcomes over cycles rather than quarters.",
        },
        {
          title: "Strategic alignment",
          text: "A preference for investments that reinforce trade, distribution and market access across the group.",
        },
        {
          title: "Governance first",
          text: "Clear structures, documented decisions and accountable stewardship from the outset.",
        },
      ],
      note: "Holdings are presented publicly once formalised.",
      cta: "Investment inquiries",
    },
    why: {
      eyebrow: "Why Coalliancex",
      title: "What Coalliancex is built on.",
      accent: [],
      intro: "Four commitments that shape how the group trades, holds and invests, and what partners can expect from it.",
      pillars: [
        {
          title: "European standards",
          text: "European norms of compliance, documentation and conduct, which Coalliancex is built to apply wherever it engages.",
        },
        {
          title: "Governance & transparency",
          text: "Clear ownership, clear mandates and clear reporting to partners. Trust is built into the structure before it is earned in results.",
        },
        {
          title: "Cross-border perspective",
          text: "A group designed around corridors rather than single markets, connecting Europe with the Gulf, India and Africa.",
        },
        {
          title: "Long-term value",
          text: "Decisions measured over cycles rather than quarters, with the aim of compounding value for the group and its partners.",
        },
      ],
    },
    partnerships: {
      eyebrow: "Strategic partnerships",
      title: "Growth, built through partnership.",
      accent: ["partnership."],
      intro:
        "Coalliancex seeks to work with producers, distributors, corporates, institutions and co-investors whose standards and horizon match its own.",
      cta: "Explore partnerships",
    },
    leadership: {
      eyebrow: "Leadership & governance",
      title: "Accountable stewardship, by design.",
      accent: ["stewardship,"],
      intro:
        "Coalliancex is built to be led with a long-term mandate: clear responsibilities, documented decisions and a governance culture established before scale, not after it.",
      principles: [
        "Clear mandates and accountability",
        "Documented, reviewable decisions",
        "Alignment with partners' long-term interests",
        "Compliance embedded from the outset",
      ],
      link: "Leadership & governance",
    },
    contact: {
      eyebrow: "Contact",
      title: "Begin a conversation.",
      accent: ["conversation."],
      intro:
        "Whether you represent an institution, a corporate, a producer or an investor, share your mandate to start a conversation with Coalliancex.",
      direct: "Prefer email?",
    },
  },

  divisions: {
    trade: {
      name: "International Trade & EXIM",
      short: "Trade & EXIM",
      summary:
        "Cross-border sourcing, import and export, designed around European standards of documentation, compliance and counterparty diligence.",
      scope: ["Sourcing & procurement", "Import & export (EXIM)", "Counterparty & compliance diligence", "Trade structuring"],
    },
    logistics: {
      name: "Logistics",
      short: "Logistics",
      summary:
        "Coordination of movement across sea, air and land, with logistics partners selected for reliability on each corridor.",
      scope: ["Multimodal coordination", "Corridor planning", "Customs & documentation", "Partner network management"],
    },
    distribution: {
      name: "Distribution",
      short: "Distribution",
      summary:
        "Routes to market, designed to connect supply with demand across markets of focus.",
      scope: ["Distribution partnerships", "Market entry", "Channel development"],
    },
    holdings: {
      name: "Holdings, Investment & Capital",
      short: "Holdings & Capital",
      summary:
        "The ownership layer of the group: long-term holdings and patient capital, designed to bind trade, logistics and distribution into one platform.",
      scope: ["Long-term holdings", "Strategic investment", "Co-investment", "Governance & stewardship"],
    },
  },

  sectors: {
    food: {
      name: "Food",
      summary: "Sourcing, trade and distribution of food products between producing and consuming markets.",
      focus: ["Cross-border sourcing", "Import & export", "Distribution partnerships"],
    },
    property: {
      name: "Property & Real Estate",
      summary: "Long-horizon real-asset opportunities where capital and local partnership can create durable value.",
      focus: ["Real assets", "Co-investment", "Long-term holding"],
    },
    medical: {
      name: "Medical",
      summary: "Medical products and equipment, where quality, compliance and traceability are non-negotiable.",
      focus: ["Medical supplies", "Equipment", "Regulatory diligence"],
    },
    electronics: {
      name: "Electronic Components",
      summary: "Trade in electronic components and parts, connecting qualified suppliers with industrial demand.",
      focus: ["Components", "Parts & equipment", "Supplier qualification"],
    },
    sustainability: {
      name: "Sustainability & Green Transition",
      summary:
        "Opportunities in the energy and resource transition, approached with the same discipline as any long-term asset.",
      focus: ["Green transition", "Resource efficiency", "Long-term assets"],
    },
    larp: {
      name: "LARP & Historical Goods",
      summary:
        "Costumes, armour, props and historical reproductions for live-action role-play, re-enactment and theatrical markets.",
      focus: ["Costumes & armour", "Props & accessories", "Historical reproductions"],
    },
  },

  markets: {
    eu: {
      name: "European Union",
      role: "Core",
      detail: "The group's frame of reference for standards, governance and conduct.",
    },
    pl: {
      name: "Poland",
      role: "Focus market",
      detail: "A market of particular focus within the European Union, at the crossroads of Central European trade.",
    },
    ae: {
      name: "UAE & Middle East",
      role: "Gateway",
      detail: "A natural hub between Europe, Asia and Africa for trade, capital and logistics.",
    },
    in: {
      name: "India",
      role: "Growth corridor",
      detail: "A large and fast-evolving economy, and a strategic corridor for sourcing and trade.",
    },
    af: {
      name: "Africa",
      role: "Long-term horizon",
      detail: "A continent of long-term opportunity in trade, food and infrastructure, approached patiently and with partners.",
    },
  },

  partnerModels: {
    suppliers: {
      name: "Producers & suppliers",
      summary: "Qualified producers seeking reliable, well-structured access to new markets.",
      examples: ["Supply agreements", "Export development", "Quality & compliance alignment"],
    },
    distributors: {
      name: "Distributors",
      summary: "Established distributors looking for dependable sourcing and long-term cooperation.",
      examples: ["Distribution agreements", "Market entry", "Category development"],
    },
    corporate: {
      name: "Corporate & institutional",
      summary: "Corporates and institutions that require a structured counterpart for cross-border trade and procurement.",
      examples: ["Procurement programmes", "Cross-border sourcing", "Strategic collaboration"],
    },
    capital: {
      name: "Co-investors & capital partners",
      summary: "Investors aligned with a patient, governance-led approach to building long-term value.",
      examples: ["Co-investment", "Joint ventures", "Long-term holdings"],
    },
  },

  trades: {
    food: {
      name: "Food",
      title: "Food, traded with traceability.",
      accent: ["traceability."],
      intro:
        "Coalliancex is built to connect producing regions with consuming markets, with the documentation, quality control and continuity that institutional buyers require.",
      overview:
        "Food trade rewards reliability above all: consistent quality, verifiable origin and dependable logistics. Coalliancex approaches food as a long-term trade line, working towards partnerships with qualified producers and established distributors in markets of focus.",
      categories: [
        {
          title: "Staple foods",
          text: "Grains, rice and pulses, where specification and continuity matter most.",
          items: ["Wheat & grains", "Rice", "Pulses & lentils"],
        },
        {
          title: "Edible oils & fats",
          text: "Vegetable oils in bulk and packed formats for industry, wholesale and retail.",
          items: ["Sunflower oil", "Rapeseed oil", "Olive oil"],
        },
        {
          title: "Sugar & sweeteners",
          text: "Refined and raw sugars and sweeteners for manufacturers and distributors.",
          items: ["Refined sugar", "Raw cane sugar", "Syrups"],
        },
        {
          title: "Packaged & specialty foods",
          text: "Finished products for retail, wholesale and hospitality channels.",
          items: ["Private label", "Regional specialities", "Beverages"],
        },
        {
          title: "Temperature-controlled goods",
          text: "Products whose quality depends on an unbroken cold chain from origin to destination.",
          items: ["Frozen foods", "Dairy", "Fresh produce"],
        },
        {
          title: "Food ingredients",
          text: "Inputs for food manufacturing, specified to the buyer's formulation.",
          items: ["Flours & starches", "Dried fruit & nuts", "Spices & seasonings"],
        },
      ],
      flow: [
        { title: "Origin", text: "Producers and growing regions qualified for quality, safety and origin documentation." },
        { title: "Specification", text: "Grade, packaging, labelling and shelf life agreed against the destination market." },
        { title: "Movement", text: "Ambient or temperature-controlled transport, with inspection at defined points." },
        { title: "Market", text: "Delivery into importers, wholesalers, retail and food-service channels." },
      ],
      approach: [
        { title: "Origin & quality", text: "Producers qualified against documented quality, safety and origin standards." },
        { title: "Compliance", text: "Food safety, labelling and import requirements addressed before goods move." },
        { title: "Documentation", text: "Certificates of origin, analysis and conformity expected to travel with each consignment." },
        { title: "Continuity", text: "Supply planned for consistency rather than one-off transactions." },
      ],
      standards: [
        {
          title: "General Food Law",
          ref: "Regulation (EC) No 178/2002",
          text: "The EU framework for food safety and traceability, one step back and one step forward.",
        },
        {
          title: "Food hygiene & HACCP",
          ref: "Regulation (EC) No 852/2004",
          text: "Hygiene obligations for food business operators, built on HACCP principles.",
        },
        {
          title: "Food information to consumers",
          ref: "Regulation (EU) No 1169/2011",
          text: "Labelling, allergen and nutrition information for food placed on the EU market.",
        },
        {
          title: "GFSI-recognised certification",
          ref: "BRCGS · IFS · FSSC 22000",
          text: "Certification schemes relevant when qualifying producers, packers and processors.",
        },
      ],
      counterparts: [
        { title: "Producers & processors", text: "Growers, mills, packers and processors with documented quality systems." },
        { title: "Importers & wholesalers", text: "Established distributors serving the markets of focus." },
        { title: "Retail & food service", text: "Retail groups, private-label owners and hospitality buyers." },
        { title: "Food manufacturers", text: "Manufacturers sourcing ingredients to specification." },
      ],
      cta: { title: "Discuss food trade.", accent: ["food"], primary: "Submit a partnership inquiry" },
    },
    medical: {
      name: "Medical",
      title: "Medical supply, compliance first.",
      accent: ["compliance"],
      intro:
        "Medical products and equipment demand documented quality, regulatory conformity and full traceability. Coalliancex approaches the sector with the diligence it requires.",
      overview:
        "Healthcare supply chains cannot tolerate uncertainty. Coalliancex's approach to medical trade is defined by regulatory diligence, qualified manufacturers and traceable movement, and by the requirement that partners hold the relevant authorisations in each market.",
      categories: [
        {
          title: "Medical consumables",
          text: "Everyday clinical consumables where consistency and conformity are essential.",
          items: ["Gloves & drapes", "Syringes & needles", "Wound care"],
        },
        {
          title: "Devices & equipment",
          text: "Medical devices and equipment for clinical and institutional buyers.",
          items: ["Diagnostic devices", "Patient monitoring", "Mobility aids"],
        },
        {
          title: "Protective equipment",
          text: "Personal protective equipment for healthcare and industry.",
          items: ["Masks & respirators", "Gowns & coveralls", "Eye & face protection"],
        },
        {
          title: "Hospital furniture & supplies",
          text: "Furnishings and supplies for wards, clinics and care facilities.",
          items: ["Beds & stretchers", "Trolleys & carts", "Ward textiles"],
        },
        {
          title: "Laboratory supplies",
          text: "Consumables and equipment for clinical and research laboratories.",
          items: ["Sample collection", "Labware", "Cold storage"],
        },
        {
          title: "Hygiene & infection control",
          text: "Products for cleaning, disinfection and infection prevention.",
          items: ["Disinfectants", "Hand hygiene", "Sterilisation consumables"],
        },
      ],
      flow: [
        { title: "Manufacturer", text: "Manufacturers evaluated for quality management systems and technical documentation." },
        { title: "Conformity", text: "CE marking, declarations of conformity and destination-market registrations verified." },
        { title: "Movement", text: "Controlled storage and transport, with batch and lot identification preserved." },
        { title: "Recipient", text: "Supply to authorised distributors, institutions and healthcare buyers." },
      ],
      approach: [
        { title: "Regulatory conformity", text: "Products assessed against the applicable EU and destination-market requirements." },
        { title: "Qualified manufacturers", text: "Manufacturers evaluated for quality systems and documentation." },
        { title: "Traceability", text: "Batch-level documentation from manufacturer to recipient." },
        { title: "Authorised channels", text: "Supply only through partners holding the relevant authorisations in each market." },
      ],
      standards: [
        {
          title: "Medical Device Regulation",
          ref: "Regulation (EU) 2017/745",
          text: "Requirements for placing medical devices on the EU market, including traceability through UDI.",
        },
        {
          title: "In Vitro Diagnostic Regulation",
          ref: "Regulation (EU) 2017/746",
          text: "The EU framework for in vitro diagnostic medical devices.",
        },
        {
          title: "Quality management",
          ref: "ISO 13485",
          text: "The quality management standard expected of medical device manufacturers.",
        },
        {
          title: "Personal protective equipment",
          ref: "Regulation (EU) 2016/425",
          text: "Design, manufacture and conformity requirements for PPE.",
        },
      ],
      counterparts: [
        { title: "Manufacturers", text: "Device and consumable manufacturers with certified quality systems." },
        { title: "Authorised distributors", text: "Distributors licensed in their markets, with regulatory capability." },
        { title: "Healthcare providers", text: "Hospitals, clinics and care providers, through their procurement channels." },
        { title: "Procurement organisations", text: "Purchasing bodies and group buyers serving healthcare." },
      ],
      cta: { title: "Discuss medical supply.", accent: ["medical"], primary: "Submit a partnership inquiry" },
    },
    electronics: {
      name: "Electronic Components",
      title: "Components for industrial demand.",
      accent: ["industrial"],
      intro:
        "Coalliancex is built to connect qualified suppliers of electronic components and parts with manufacturers and industrial buyers, with the authenticity and documentation the sector requires.",
      overview:
        "In electronic components, provenance is everything. Coalliancex's approach centres on supplier qualification, authenticity controls and documented chains of custody, so that industrial buyers can source with confidence.",
      categories: [
        {
          title: "Semiconductors & ICs",
          text: "Integrated circuits, microcontrollers, memory and discrete semiconductors.",
          items: ["Microcontrollers", "Memory", "Discrete semiconductors"],
        },
        {
          title: "Passive components",
          text: "Resistors, capacitors, inductors and related parts in production volumes.",
          items: ["Capacitors", "Resistors", "Inductors"],
        },
        {
          title: "Electromechanical parts",
          text: "Connectors, relays, switches and assemblies for industrial applications.",
          items: ["Connectors", "Relays", "Switches"],
        },
        {
          title: "Sensors & modules",
          text: "Sensing, communication and interface modules for equipment makers.",
          items: ["Sensors", "Wireless modules", "Displays"],
        },
        {
          title: "Power components",
          text: "Components for power conversion, protection and energy storage.",
          items: ["Power supplies", "Power semiconductors", "Circuit protection"],
        },
        {
          title: "Industrial equipment parts",
          text: "Parts and sub-assemblies that support production and maintenance.",
          items: ["Automation parts", "Spare parts", "Sub-assemblies"],
        },
      ],
      flow: [
        { title: "Source", text: "Franchised and qualified independent sources, prioritised by traceability to the manufacturer." },
        { title: "Verify", text: "Documentation review and inspection in line with counterfeit-avoidance practice." },
        { title: "Handle", text: "Moisture- and ESD-sensitive parts stored and packed to specification." },
        { title: "Deliver", text: "Delivery to manufacturers and industrial buyers with chain-of-custody records." },
      ],
      approach: [
        { title: "Supplier qualification", text: "Suppliers assessed for authenticity, quality systems and continuity." },
        { title: "Authenticity", text: "Documentation and inspection that guard against counterfeit parts." },
        { title: "Handling & packaging", text: "ESD protection, moisture-sensitivity control and original packaging preserved." },
        { title: "Export compliance", text: "Dual-use and export-control requirements checked before any commitment." },
      ],
      standards: [
        {
          title: "Counterfeit avoidance",
          ref: "SAE AS6081 · AS5553",
          text: "Industry standards for detecting and avoiding counterfeit electronic parts.",
        },
        {
          title: "Hazardous substances",
          ref: "Directive 2011/65/EU (RoHS)",
          text: "Limits on hazardous substances in electrical and electronic equipment.",
        },
        {
          title: "Chemicals in articles",
          ref: "Regulation (EC) No 1907/2006 (REACH)",
          text: "Obligations to communicate substances of very high concern in articles.",
        },
        {
          title: "Dual-use export controls",
          ref: "Regulation (EU) 2021/821",
          text: "Controls on the export, brokering and transit of dual-use items.",
        },
      ],
      counterparts: [
        { title: "Component manufacturers", text: "Manufacturers and their franchised distribution." },
        { title: "Contract manufacturers", text: "EMS providers and assemblers building to customer designs." },
        { title: "Equipment makers", text: "OEMs in industrial, energy and automation sectors." },
        { title: "Maintenance & operations", text: "Industrial buyers sourcing parts for maintenance, repair and operations." },
      ],
      cta: { title: "Discuss component sourcing.", accent: ["sourcing."], primary: "Submit a partnership inquiry" },
    },
    larp: {
      name: "LARP & Historical Goods",
      title: "Crafted goods for living history.",
      accent: ["living"],
      intro:
        "Costumes, armour, props and historical reproductions for live-action role-play, re-enactment and theatre, connecting skilled makers with specialist retailers, organisers and productions.",
      overview:
        "LARP, historical re-enactment and theatre depend on goods that look authentic, last in use and are safe to wear. Coalliancex approaches this specialist market as it does any trade line: with qualified makers, clear specifications and dependable logistics.",
      categories: [
        {
          title: "Mail armour",
          text: "Steel mail, riveted or butted, from full shirts to individual pieces.",
          items: ["Hauberks & shirts", "Coifs", "Mantles & aventails"],
        },
        {
          title: "Plate & leather armour",
          text: "Helmets, plate and hardened-leather armour for events and performance.",
          items: ["Helmets", "Gauntlets & bracers", "Leather cuirasses"],
        },
        {
          title: "Garb & costumes",
          text: "Period and fantasy garments, textiles and accessories.",
          items: ["Tunics & gambesons", "Cloaks", "Dresses & surcoats"],
        },
        {
          title: "Props & reproductions",
          text: "Event-safe props, historical reproductions and decorative pieces.",
          items: ["Foam & latex props", "Replicas", "Decorative pieces"],
        },
        {
          title: "Leatherwork & accessories",
          text: "Belts, pouches, bags and finishing pieces that complete a character.",
          items: ["Belts & pouches", "Bags & scabbards", "Buckles & fittings"],
        },
        {
          title: "Camp & event equipment",
          text: "Tents, furniture and tableware for encampments and period events.",
          items: ["Period tents", "Camp furniture", "Tableware & lighting"],
        },
      ],
      flow: [
        { title: "Workshop", text: "Makers and manufacturers selected for craftsmanship, materials and capacity." },
        { title: "Specification", text: "Sizing, materials, finishes and event-safety requirements agreed in advance." },
        { title: "Movement", text: "Consolidated shipping of heavy and bulky goods, packed to protect finishes." },
        { title: "Market", text: "Distribution to specialist retailers, event organisers and productions." },
      ],
      approach: [
        { title: "Skilled makers", text: "Workshops and manufacturers selected for craftsmanship and consistency." },
        { title: "Safety & materials", text: "Materials and finishes assessed for safe use at events and on stage." },
        { title: "Specification & sizing", text: "Clear sizing, weight and material specifications for every range." },
        { title: "Specialist distribution", text: "Routes to market through retailers, organisers and productions." },
      ],
      standards: [
        {
          title: "General product safety",
          ref: "Regulation (EU) 2023/988 (GPSR)",
          text: "Safety requirements for consumer products placed on the EU market.",
        },
        {
          title: "Nickel release",
          ref: "REACH Annex XVII, entry 27",
          text: "Limits on nickel release from metal items in prolonged contact with the skin.",
        },
        {
          title: "Textile labelling",
          ref: "Regulation (EU) No 1007/2011",
          text: "Fibre names and composition labelling for textile products.",
        },
        {
          title: "Replicas & event rules",
          ref: "National and event-level rules",
          text: "Rules on replica weapons and props vary by country and by event, and are assessed market by market.",
        },
      ],
      counterparts: [
        { title: "Workshops & makers", text: "Armourers, smiths, leatherworkers and costume makers." },
        { title: "Specialist retailers", text: "Physical and online retailers serving LARP and re-enactment." },
        { title: "Event organisers", text: "Organisers of LARP events, festivals and historical re-enactments." },
        { title: "Theatre & productions", text: "Stage, film and television productions sourcing costume and props." },
      ],
      showcase: {
        eyebrow: "In focus",
        title: "The craft of mail armour.",
        accent: ["mail"],
        text: "Mail is among the oldest forms of armour and still among the most demanding to make well. A single shirt can hold tens of thousands of rings, each one closed by hand. Ring size, wire gauge and closure, riveted or butted, decide its weight, strength and authenticity.",
        setCaption: "Illustrative range: mail shirts, hauberk, coif and mantle, with leather and brass fittings.",
        details: [
          { key: "weave", title: "The weave", text: "The European four-in-one pattern: every ring linked through four others for strength and drape." },
          { key: "buckles", title: "Straps & buckles", text: "Leather straps and metal buckles close the garment and let it be adjusted to the wearer." },
          { key: "collar", title: "The collar", text: "A leather collar with brass fittings finishes the neckline and carries the weight evenly." },
          { key: "coif", title: "The coif", text: "A mail hood protecting head and neck, worn under a helmet or on its own." },
          { key: "mantle", title: "The mantle", text: "A shoulder cape of mail with a lined leather collar, layered over a shirt for coverage." },
        ],
      },
      cta: { title: "Discuss LARP & historical goods.", accent: ["historical"], primary: "Submit a partnership inquiry" },
    },
  },

  tradePage: {
    eyebrow: "Trade line",
    overview: "Overview",
    categoriesEyebrow: "Focus categories",
    categoriesTitle: "What the trade line covers.",
    examplesLabel: "Examples",
    flowEyebrow: "From origin to market",
    flowTitle: "How goods move.",
    approachEyebrow: "Approach",
    approachTitle: "How Coalliancex approaches it.",
    standardsEyebrow: "Standards & frameworks",
    standardsTitle: "The rules the trade answers to.",
    standardsNote:
      "Reference frameworks Coalliancex considers when qualifying partners and products. Requirements vary by product and destination market. This is not a statement of certification.",
    counterpartsEyebrow: "Counterparts",
    counterpartsTitle: "Who Coalliancex seeks to work with.",
    counterpartsCta: "Propose a partnership",
    corridorsEyebrow: "Markets of focus",
    otherEyebrow: "Other trade lines",
    allTrade: "All trade lines",
  },

  greenPillars: {
    materials: {
      name: "Green Materials",
      summary: "Recycled, circular and bio-based materials moving into new markets.",
      detail:
        "Recycled metals, polymers and fibres, circular inputs and bio-based alternatives are becoming mainstream industrial materials. Coalliancex looks for opportunities to move them between producers and the manufacturers that need them.",
      focus: ["Recycled materials", "Circular inputs", "Bio-based alternatives"],
    },
    energy: {
      name: "Clean Energy",
      summary: "Solar, energy storage, EV infrastructure and energy-efficiency technologies.",
      detail:
        "The energy transition is, at its core, a trade in equipment and components. Coalliancex's interest spans solar and storage hardware, EV-charging infrastructure and technologies that improve energy efficiency.",
      focus: ["Solar & storage", "EV infrastructure", "Energy efficiency"],
    },
    commerce: {
      name: "Sustainable Commerce",
      summary: "Sustainable agriculture, packaging, specialty products and resource-efficient solutions.",
      detail:
        "Sustainability is increasingly a feature of everyday products, from agricultural goods and packaging to specialty products designed to use fewer resources.",
      focus: ["Sustainable agriculture", "Sustainable packaging", "Resource-efficient products"],
    },
    logistics: {
      name: "Green Logistics",
      summary: "More efficient transportation, optimised supply chains and lower-impact distribution.",
      detail:
        "How goods move matters as much as what they are. Coalliancex brings its logistics perspective to more efficient transport, better-planned supply chains and lower-impact distribution.",
      focus: ["Efficient transport", "Optimised supply chains", "Lower-impact distribution"],
    },
  },

  sustainability: {
    hero: {
      eyebrow: "Coalliancex Green",
      title: "The Green Transition",
      accent: ["Green"],
      intro: "Coalliancex Green: trading the products and technologies shaping a more resource-efficient world.",
    },
    intro: {
      eyebrow: "Coalliancex Green",
      title: "Sustainability in real-world trade.",
      accent: ["real-world"],
    },
    ecosystem: {
      eyebrow: "The ecosystem",
      title: "From source to global distribution.",
      accent: ["global"],
    },
    pillars: {
      eyebrow: "Business pillars",
      title: "Four pillars of Coalliancex Green.",
      accent: ["pillars"],
    },
    flow: {
      eyebrow: "The Coalliancex model",
      title: "Source. Trade. Distribute. Invest.",
      accent: ["Invest."],
      intro: "Coalliancex Green follows the same model as the rest of the group: a trading and holding house, not a consultancy.",
      steps: [
        { title: "Source", text: "Identify credible producers of sustainable products and technologies." },
        { title: "Trade", text: "Structure cross-border transactions with documentation and diligence." },
        { title: "Distribute", text: "Develop routes to market with logistics and distribution partners." },
        { title: "Invest", text: "Commit long-term capital where durable value emerges." },
      ],
    },
    principles: {
      eyebrow: "Our approach",
      title: "Credibility before claims.",
      accent: ["Credibility"],
      items: [
        { title: "Verifiable product claims", text: "Environmental attributes supported by documentation, not marketing." },
        { title: "Traceable supply chains", text: "Origin and movement documented from source to destination." },
        { title: "Commercial durability", text: "Opportunities that stand on their economics, not on subsidies alone." },
        { title: "Long-term partnership", text: "Relationships structured to grow as markets mature." },
      ],
    },
    note: "Coalliancex Green is a strategic area of trading and investment development. The categories described are areas of focus and do not each represent an established Coalliancex business.",
  },

  about: {
    hero: {
      eyebrow: "About Coalliancex",
      title: "European roots, global horizon.",
      accent: ["global"],
      intro:
        "Coalliancex brings international trading, holdings and investment together under one philosophy: value is created by moving it carefully across borders, and by holding it for the long term.",
    },
    statement:
      "The name Coalliancex joins co-, alliance and the x of exchange: partners who act together, and the movement of value across markets and borders.",
    story: {
      eyebrow: "Our story",
      title: "Value, carried forward.",
      accent: ["forward."],
      paragraphs: [
        "Coalliancex is built as an international group rather than a single-market business: a structure designed to trade, to hold and to invest across the corridors that connect Europe with the Middle East, India and Africa.",
        "Its outlook is European: in how it is built to govern itself, document its decisions and treat its partners. Its horizon is global, and its measure of success is long-term value rather than short-term volume.",
        "The result is a group designed for institutional and corporate counterparts: disciplined in execution, deliberate in growth and built for decades, not transactions.",
      ],
    },
    principles: {
      eyebrow: "Principles",
      title: "What defines Coalliancex.",
      accent: ["defines"],
      items: [
        { title: "Resilience", text: "We favour structures that endure over those that merely move quickly." },
        {
          title: "Reputation",
          text: "Every commitment carries the group's name. Counterparts and commitments are chosen accordingly.",
        },
        { title: "Partnership", text: "Relationships are built to last beyond a single deal." },
        { title: "Horizon", text: "The aim is to compound value across cycles and across borders." },
      ],
    },
    structure: {
      eyebrow: "Group structure",
      title: "One group, four disciplines.",
      accent: ["four"],
      intro: "Coalliancex is organised around complementary business areas under a single holding philosophy.",
      groupLabel: "Coalliancex Group",
      groupText: "Holding, governance and capital allocation",
    },
    governance: {
      eyebrow: "Governance",
      title: "Structure before scale.",
      accent: ["scale."],
      intro: "The principles Coalliancex is built on for committing capital, conducting trade and working with partners.",
      items: [
        { title: "Clear mandates", text: "Defined responsibilities and decision rights across every business area." },
        { title: "Documented decisions", text: "Decisions that are recorded, reviewable and traceable." },
        {
          title: "Compliance as a prerequisite",
          text: "Counterparty diligence and trade compliance treated as prerequisites, not formalities.",
        },
        { title: "Transparency with partners", text: "Clear reporting and open communication with those who share our commitments." },
      ],
    },
    cta: {
      eyebrow: "Next",
      title: "See how the group creates value.",
      accent: ["value."],
      primary: "Explore trade",
      secondary: "Start a conversation",
    },
  },

  tradeHub: {
    hero: {
      eyebrow: "Trade",
      title: "International trade, structured.",
      accent: ["structured."],
      intro:
        "Coalliancex is built to source, move and distribute goods across borders, connecting qualified producers with demand in markets of focus under European standards of documentation, compliance and counterparty diligence.",
    },
    core: {
      eyebrow: "How Coalliancex trades",
      title: "From sourcing to distribution.",
      accent: ["distribution."],
    },
    scopeLabel: "Scope",
    lines: {
      eyebrow: "Trade lines",
      title: "Trade lines of strategic focus.",
      accent: ["strategic"],
      intro: "Each trade line is a strategic focus, developed deliberately and with qualified partners.",
      note: "Trade lines are areas of strategic focus under development. Specific activities will be presented as they are formalised.",
    },
    connection: {
      eyebrow: "The Coalliancex model",
      title: "Source. Trade. Distribute. Invest.",
      accent: ["Invest."],
      steps: [
        { title: "Source", text: "Producers and suppliers, qualified against European standards before any commitment." },
        { title: "Trade", text: "Cross-border transactions structured with documentation, compliance and counterparty diligence." },
        { title: "Distribute", text: "Routes to market, designed to be built with long-term logistics and distribution partners." },
        { title: "Invest", text: "Long-term capital and ownership where trade reveals durable value." },
      ],
    },
    green: {
      eyebrow: "Coalliancex Green",
      title: "Sustainable products and technologies.",
      accent: ["Sustainable"],
      text: "Recycled and bio-based materials, clean-energy equipment, sustainable packaging and green logistics: the trade side of the green transition.",
      link: "Explore Coalliancex Green",
    },
    cta: {
      eyebrow: "Trade inquiries",
      title: "Propose a trade partnership.",
      accent: ["partnership."],
      primary: "Submit a partnership inquiry",
    },
  },

  portfolio: {
    hero: {
      eyebrow: "Portfolio & investments",
      title: "Patient capital, with conviction.",
      accent: ["conviction."],
      intro:
        "Coalliancex is built to invest with patience and conviction, not on a fund clock, and to work alongside partners and management to build rather than merely allocate.",
    },
    approach: {
      eyebrow: "Investment approach",
      title: "Our approach to investment.",
      accent: ["investment."],
      items: [
        { title: "Horizon", text: "Long-term by default. An investment is held for as long as it creates value." },
        {
          title: "Alignment",
          text: "A preference for opportunities that strengthen trade, distribution or market access across the group.",
        },
        { title: "Partnership", text: "Designed to work alongside management and co-investors, contributing structure and governance." },
        { title: "Discipline", text: "Rigorous diligence, clear investment theses and documented decision-making." },
      ],
    },
    criteria: {
      eyebrow: "What we look for",
      title: "Investment criteria.",
      accent: ["criteria."],
      items: [
        "Clear strategic fit with Coalliancex's business areas or sectors of interest",
        "Management and partners with a long-term orientation",
        "Sound governance, or the willingness to build it",
        "Resilient demand and a defensible market position",
        "Cross-border potential within markets of focus",
      ],
    },
    sectors: {
      eyebrow: "Sectors of interest",
      title: "Where capital will be directed.",
      accent: ["capital"],
      intro: "Investment interest is concentrated on six sectors of strategic relevance.",
    },
    holdings: {
      eyebrow: "Holdings",
      title: "Portfolio disclosures.",
      accent: ["disclosures."],
      intro: "Coalliancex publishes holdings once they are formalised and cleared for disclosure.",
      empty: "No holdings are publicly disclosed at this time. This register will be updated as investments are formalised.",
    },
    cta: {
      eyebrow: "Investment inquiries",
      title: "Present an opportunity.",
      accent: ["opportunity."],
      intro: "Founders, owners and co-investors are invited to share opportunities aligned with our approach.",
      primary: "Submit an investment inquiry",
    },
  },

  presence: {
    hero: {
      eyebrow: "Global presence",
      title: "Corridors, not single markets.",
      accent: ["Corridors,"],
      intro:
        "Coalliancex looks at the world through the corridors that connect Europe with the Middle East, India and Africa, where trade, capital and long-term opportunity meet.",
    },
    map: {
      eyebrow: "Markets of focus",
      title: "Europe at the core.",
      accent: ["core."],
      intro: "Five markets of focus define where Coalliancex directs its attention, connected by strategic corridors.",
      footnote:
        "Markets of focus indicate strategic orientation. They do not denote offices, subsidiaries or registered operations.",
    },
    corridors: {
      eyebrow: "Strategic corridors",
      title: "Where value can move.",
      accent: ["move."],
      items: [
        {
          title: "Europe — Gulf",
          text: "Connecting European standards and demand with the Gulf's role as a hub for trade and capital.",
        },
        {
          title: "Europe — India",
          text: "Linking European markets with one of the world's largest sourcing and consumer economies.",
        },
        { title: "Europe — Africa", text: "A long-term corridor for trade, food and infrastructure, approached with partners." },
        { title: "Gulf — India & Africa", text: "Routes through the Gulf that connect Asian and African markets." },
      ],
    },
    offices: {
      eyebrow: "Offices",
      title: "Registered office & representation.",
      empty: "Registered office and representation details will be published here.",
    },
    cta: {
      eyebrow: "Contact",
      title: "Discuss a corridor.",
      accent: ["corridor."],
      primary: "Start a conversation",
    },
  },

  leadership: {
    approach: {
      eyebrow: "Leadership approach",
      title: "How Coalliancex is led.",
      accent: ["led."],
      items: [
        {
          title: "Stewardship",
          text: "Leaders are expected to act as custodians of capital and reputation, not only as managers of activity.",
        },
        { title: "Accountability", text: "Clear ownership of decisions, with responsibilities that are defined and visible." },
        { title: "Long-term orientation", text: "Decisions measured against the value they create over cycles, not quarters." },
      ],
    },
    profiles: {
      eyebrow: "Leadership team",
      title: "The people behind Coalliancex.",
      accent: ["people"],
      empty: "Leadership profiles will be published here.",
    },
    cta: {
      eyebrow: "Corporate inquiries",
      title: "Engage with Coalliancex.",
      accent: ["Coalliancex."],
      primary: "Submit a corporate inquiry",
    },
  },

  partnerships: {
    hero: {
      eyebrow: "Partnerships",
      title: "Growth through partnership.",
      accent: ["partnership."],
      intro:
        "Coalliancex seeks to grow alongside partners whose standards and horizon match its own: producers, distributors, corporates, institutions and co-investors.",
    },
    models: {
      eyebrow: "Partnership models",
      title: "Four ways to work with Coalliancex.",
      accent: ["work"],
    },
    offer: {
      eyebrow: "What Coalliancex brings",
      title: "A structured counterpart.",
      accent: ["structured"],
      items: [
        { title: "European standards", text: "Documentation, compliance and conduct held to European norms." },
        {
          title: "Cross-border perspective",
          text: "A view built around the corridors connecting Europe, the Gulf, India and Africa.",
        },
        { title: "Integrated disciplines", text: "Trade, logistics, distribution and capital, designed to work within one group." },
        { title: "Long-term commitment", text: "Partnerships structured to last beyond a single transaction." },
      ],
    },
    seek: {
      eyebrow: "What we look for",
      title: "Aligned standards. Shared horizon.",
      accent: ["horizon."],
      items: [
        "A long-term orientation",
        "Transparency and sound governance",
        "Quality, compliance and traceability",
        "Commercial discipline and reliability",
        "Complementary capabilities or market access",
      ],
    },
    process: {
      eyebrow: "Process",
      title: "From introduction to execution.",
      accent: ["execution."],
      steps: [
        { title: "Introduction", text: "Share your organisation, mandate and objectives through a partnership inquiry." },
        { title: "Assessment", text: "Strategic fit, standards and counterparty diligence are assessed." },
        { title: "Structuring", text: "Terms, responsibilities and governance are agreed and documented." },
        { title: "Execution", text: "The partnership moves forward with clear reporting and review points." },
      ],
    },
    cta: {
      eyebrow: "Partnership inquiries",
      title: "Propose a partnership.",
      accent: ["partnership."],
      primary: "Submit a partnership inquiry",
    },
  },

  contact: {
    hero: {
      eyebrow: "Contact",
      title: "Begin a conversation.",
      accent: ["conversation."],
      intro:
        "Select the nature of your inquiry and share your mandate to start a conversation with Coalliancex.",
    },
    routes: {
      eyebrow: "Inquiry routes",
      title: "Choose your route.",
      accent: ["route."],
    },
    direct: {
      title: "Direct contact",
      emailLabel: "Email",
      emailPending: "A direct inquiries address will be published here. In the meantime, please use the form.",
      responseNote: "Please do not include confidential information in a first message.",
    },
  },

  privacy: {
    hero: {
      eyebrow: "Legal",
      title: "Privacy notice.",
      intro: "How information submitted through this website is handled.",
    },
    updated: "Last updated: September 2026",
    sections: [
      {
        title: "Scope",
        paragraphs: ["This notice applies to information submitted through the Coalliancex website, including its inquiry forms."],
      },
      {
        title: "Information we collect",
        paragraphs: [
          "When you submit an inquiry, we collect the details you provide: your name, organisation, role, email address, country and message.",
          "This website does not use advertising or tracking cookies.",
        ],
      },
      {
        title: "How information is used",
        paragraphs: [
          "Information is used solely to review and respond to your inquiry and to keep a record of correspondence. It is not sold or shared for marketing purposes.",
        ],
      },
      {
        title: "Retention",
        paragraphs: ["Inquiry data is retained only for as long as necessary to respond and to meet legal obligations."],
      },
      {
        title: "Your rights",
        paragraphs: [
          "Under the EU General Data Protection Regulation you may request access to, correction of or deletion of your personal data, and you may object to its processing. Requests can be made through the contact form.",
        ],
      },
      {
        title: "Data controller",
        paragraphs: ["The identity and registered address of the data controller will be published on this page."],
      },
    ],
  },

  legal: {
    hero: {
      eyebrow: "Legal",
      title: "Legal notice.",
      intro: "Who operates this website, and the terms on which its content is published.",
    },
    updated: "Last updated: October 2026",
    sections: [
      {
        title: "Website operator",
        paragraphs: [
          "This website is published by Coalliancex. The registered details of the operating entity are listed below. Any detail not yet shown will be published on this page.",
        ],
        slot: "operator",
      },
      {
        title: "Purpose of this website",
        paragraphs: [
          "This website presents the Coalliancex group, its approach and its areas of strategic focus. It is provided for general information only.",
          "The sectors, markets and corridors described on this website are areas of focus. They are not a statement of current operations, offices, subsidiaries or results.",
        ],
      },
      {
        title: "No offer or advice",
        paragraphs: [
          "Nothing on this website is an offer to sell, or a solicitation of an offer to buy, any security, financial instrument or interest in any business. Nor is it investment, legal, tax or other professional advice. Any investment or partnership discussion is subject to separate written agreements and to the law that applies to the parties.",
        ],
      },
      {
        title: "Accuracy of information",
        paragraphs: [
          "Content is prepared with care and reviewed periodically, but Coalliancex gives no warranty that it is complete, accurate or current. Statements about intentions and areas of focus are forward-looking and may change without notice.",
        ],
      },
      {
        title: "External links",
        paragraphs: [
          "This website may link to third-party websites. Coalliancex has no control over their content and accepts no responsibility for it. A link does not imply endorsement.",
        ],
      },
      {
        title: "Intellectual property",
        paragraphs: [
          "The Coalliancex name and marks, and the text, graphics, layout and code of this website, are protected by intellectual property law. Any use beyond personal, non-commercial viewing requires prior written consent.",
        ],
      },
      {
        title: "Contact",
        paragraphs: [
          "Questions about this notice can be sent through the inquiry form on the contact page.",
        ],
      },
    ],
    operator: {
      legalName: "Legal name",
      registeredOffice: "Registered office",
      registration: "Registration and VAT numbers",
      email: "Email",
      hosting: "Hosting provider",
      pending: "To be published",
    },
  },

  terms: {
    hero: {
      eyebrow: "Legal",
      title: "Terms of use.",
      intro: "The conditions that apply when you use this website.",
    },
    updated: "Last updated: October 2026",
    sections: [
      {
        title: "Acceptance",
        paragraphs: [
          "By accessing or using this website you agree to these terms. If you do not agree, please do not use the website.",
        ],
      },
      {
        title: "Use of the website",
        paragraphs: [
          "You may browse the website and use its inquiry form for legitimate business purposes. You agree not to interfere with its operation or security, attempt to gain unauthorised access to it or to its systems, submit unlawful, misleading or automated content through its forms, or copy or scrape its content at scale.",
        ],
      },
      {
        title: "Information only",
        paragraphs: [
          "The website is provided for general information. It is not an offer, a solicitation or advice of any kind. No contract, partnership or investment relationship is formed by using it or by submitting an inquiry.",
        ],
      },
      {
        title: "Inquiries",
        paragraphs: [
          "Submitting an inquiry does not oblige Coalliancex to respond, to enter into discussions or to treat the inquiry as confidential beyond what the privacy notice describes. Please do not include confidential or commercially sensitive information in a first message.",
        ],
      },
      {
        title: "Intellectual property",
        paragraphs: [
          "All content on this website, including the Coalliancex name and marks, text, imagery, graphics and code, belongs to Coalliancex or its licensors. No licence is granted other than to view the website for its intended purpose.",
        ],
      },
      {
        title: "Availability",
        paragraphs: [
          "The website is provided as is and as available. Coalliancex may change, suspend or withdraw any part of it at any time without notice.",
        ],
      },
      {
        title: "Limitation of liability",
        paragraphs: [
          "To the fullest extent permitted by law, Coalliancex is not liable for any loss or damage arising from the use of, or reliance on, this website or its content. Nothing in these terms limits any liability that cannot be limited under applicable law.",
        ],
      },
      {
        title: "Changes to these terms",
        paragraphs: [
          "These terms may be updated from time to time. The version published on this page applies from its date of publication.",
        ],
      },
      {
        title: "Governing law",
        paragraphs: [
          "These terms are governed by the law of the country in which the operator of this website is registered, as stated in the legal notice. This does not affect any mandatory protection you have under the law of your country of residence.",
        ],
      },
    ],
  },

  cookies: {
    hero: {
      eyebrow: "Legal",
      title: "Cookie policy.",
      intro: "Which cookies this website sets, and why.",
    },
    updated: "Last updated: October 2026",
    sections: [
      {
        title: "What cookies are",
        paragraphs: [
          "Cookies are small text files that a website stores in your browser. They let the site remember information between visits.",
        ],
      },
      {
        title: "Cookies on this website",
        paragraphs: [
          "This website sets a single first-party cookie, and only when you choose a language with the language switcher. It contains no personal data.",
        ],
        slot: "register",
      },
      {
        title: "What this website does not use",
        paragraphs: [
          "This website uses no analytics, advertising, social media or other tracking cookies, and no third-party cookies. Your browsing is not profiled.",
        ],
      },
      {
        title: "Consent",
        paragraphs: [
          "The language cookie is strictly necessary to provide a feature you have explicitly requested, so it is set without a consent banner. If analytics or other non-essential cookies are ever introduced, this policy will be updated and your consent will be asked for first.",
        ],
      },
      {
        title: "Managing cookies",
        paragraphs: [
          "You can view and delete cookies in your browser settings at any time. If you delete the language cookie, the website will simply choose a language from your browser preferences on your next visit.",
        ],
      },
      {
        title: "Changes to this policy",
        paragraphs: [
          "This policy is updated whenever the cookies this website uses change.",
        ],
      },
    ],
    register: {
      caption: "Cookies set by this website",
      columns: {
        name: "Cookie",
        purpose: "Purpose",
        duration: "Duration",
        category: "Type",
      },
      rows: {
        locale: {
          purpose: "Remembers the language you selected.",
          duration: "12 months",
          category: "Strictly necessary, first-party",
        },
      },
    },
  },

  inquiry: {
    title: "Inquiry",
    types: {
      partnership: { label: "Partnership", description: "Supply, distribution or strategic collaboration" },
      investment: { label: "Investment", description: "Opportunities, co-investment and capital" },
      corporate: { label: "Corporate", description: "Institutional and corporate matters" },
      general: { label: "General", description: "Any other inquiry" },
    },
    fields: {
      type: "Nature of inquiry",
      name: "Full name",
      organisation: "Organisation",
      role: "Role / title",
      email: "Business email",
      country: "Country",
      message: "Your message",
      messagePlaceholder: "Briefly describe your organisation, your mandate and what you would like to explore.",
      consent: "I agree that Coalliancex may use these details to respond to my inquiry, as described in the",
      privacyLink: "privacy notice",
      optional: "Optional",
    },
    submit: "Send inquiry",
    submitting: "Sending…",
    success: {
      title: "Thank you for contacting Coalliancex.",
      text: "We have received your inquiry and will be in touch.",
      again: "Send another inquiry",
    },
    error: "Something went wrong while sending your inquiry. Please try again.",
    unavailable: "Online inquiries are temporarily unavailable. Please try again later.",
    validation: {
      required: "Required",
      email: "Enter a valid email address",
      tooShort: "Please add a little more detail",
      consent: "Please confirm to continue",
    },
  },

  notFound: {
    eyebrow: "404",
    title: "This page has moved on.",
    text: "Error 404: the page you are looking for does not exist or is no longer available.",
    cta: "Return to the homepage",
  },

  footer: {
    statement:
      "A European-rooted international trading, holding and investment group, built to connect markets, partners and capital across borders.",
    groups: { group: "Group", businesses: "Businesses", contact: "Inquiries" },
    rights: "All rights reserved.",
    languages: "Languages",
    legal: "Legal",
  },
};

export default en;
