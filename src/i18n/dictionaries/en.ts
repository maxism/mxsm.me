import type { Dictionary } from "@/i18n/types";

export const en: Dictionary = {
  meta: {
    title: "Max Ulianov — CTPO, MWS AI Agents Platform",
    description:
      "Max Ulianov, CTPO at MWS AI: a platform for AI agents. Before that, a bank in Tashkent and satellite launches. Also rugs.",
    ogDescription: "AI agents, before that a bank and satellites. Also rugs.",
    ogLocale: "en_US",
  },
  masthead: {
    name: "Max Ulianov",
    nameGlitch: "Max Ulianov",
    langSwitch: "language",
    place: "moscow",
  },
  nav: {
    primary: "primary",
    home: "who",
    about: "about",
    plates: {
      currently: "now",
      archive: "before",
      podcast: "podcast",
      signal: "signal",
      mask: "mask",
      rug: "rug",
      contact: "write",
    },
  },
  plates: {
    identity: {
      bio: "I'm in IT. CTPO at MWS AI, working on AI agents. I live in Moscow.",
      bioEm: "I think about more than code, teams and processes. There's also a podcast, rugs, and a mask with my inner demons.",
      aboutLink: "about ↗",
    },
    currently: {
      heading: "/ now",
      headingGlitch: "// now",
      and: "and",
      roles: [
        {
          n: "01",
          name: "MWS AI",
          href: "https://mts.ai/",
          facts: [
            { key: "since", value: "December 2025" },
            { key: "in charge of", value: "AI Agents Platform" },
            { key: "group", value: "MTS Web Services" },
          ],
          prose: "An agent is when you write \"find my family theatre tickets for the weekend\", and it finds them and books them for you. We make a platform where companies build their own agents and run them on their own servers. Most of it is under NDA.",
          press: {
            lead: "This year we shipped",
            items: [
              { label: "AI Force", href: "https://habr.com/ru/companies/mts_ai/articles/1038988/" },
              { label: "version 4.0", href: "https://bytemag.ru/novye-vozmozhnosti-platformy-ii-agentov-mws-ai-50941/" },
              { label: "a contact centre product", href: "https://corp.cnews.ru/news/line/2026-11-09_mws_ai_vyvela_na_vneshnij_rynok" },
            ],
          },
        },
        {
          n: "02",
          name: "Untitled Team",
          prose: "When we were building the bank, people wrote in our chats: \"guys, we'd follow you anywhere\". I want to turn these people into a community where they share what they know and find work and fun projects.",
          facts: [
            { key: "since", value: "2025" },
            { key: "role", value: "co-founder" },
          ],
        },
      ],
    },
    archive: {
      heading: "/ before",
      headingGlitch: "// before",
      teaser: "Since 2010, six places, four countries.",
      aboutLink: "more on about ↗",
      items: [
        {
          years: "2023 — 25",
          name: "Untitled Bank",
          line: "Co-CEO and CTO. We started with an idea and no team. Hired more than 100 people, built our own core banking, EMV, 3DS and HSM. The licence we were building on was revoked before launch. Uzbekistan.",
        },
        {
          years: "2021 — 23",
          name: "Precious Payload",
          href: "https://www.linkedin.com/company/preciouspayload",
          line: "Co-founder and CTO. I helped from the very start and joined officially after the first investment. Software for booking satellite launches. UAE.",
        },
        {
          years: "2020 — 21",
          name: "Palebluedot",
          line: "CTO. Mobile apps and habit trackers, among them Fabble, OneSpace, Codewards. UAE.",
        },
        {
          years: "2017 — 18",
          name: "Moeco",
          href: "https://moeco.io/",
          line: "Tech lead, then co-CTO. A blockchain network for IoT, a $5M round from Bitfury in 2017. Germany.",
        },
        {
          years: "2015 — 20",
          name: "RentaTeam",
          href: "https://www.rentateam.ru/",
          line: "Co-founder and CTO. A mobile and web studio: Dodo, Volkswagen, VCV, Timepad. Russia.",
        },
        {
          years: "2010 — 15",
          name: "Ministry of Digital Development",
          line: "From full-stack developer to team lead. Internal systems. Russia.",
        },
      ],
    },
    podcast: {
      metaPlate: "04 · SHITBUSTARDS",
      metaWith: "mike zharchev",
      metaEpisodes: "{count} eps · S{season}",
      metaOnAir: "since {since}",
      footTemplate: "An uncivilised conversational podcast about life, tech, music and everything else. Two hosts, zero script. With Mike Zharchev since {since}.",
      metaFallback: [
        { key: "WITH", value: "mike zharchev" },
        { key: "ON AIR", value: "since mar 2024 · S2" },
      ],
      heading: "SHITBUSTARDS",
      headingGlitch: "SHITBUSTARDS",
      ticker: "★ ON AIR · SHITBUSTARDS · LIFE · PEOPLE · S2 · ",
      tickerBrand: "SHITBUSTARDS",
      onAir: "ON AIR",
      foot: "An uncivilised conversational podcast about life, tech, music and everything else. Two hosts, zero script. With Mike Zharchev since March 2024.",
    },
    signal: {
      meta: [
        { key: "TYPE", value: "sound and text" },
        { key: "STACK", value: "webgl · web audio" },
      ],
      heading: "/ signal",
      headingGlitch: "// signal",
      quote: ["Sound", "Text", "WebGL"],
      metaRows: [
        { key: "stack", value: "WebGL, Web Audio, speech synthesis" },
        { key: "origin", value: "from the home page" },
        { key: "session", value: "different each visit" },
      ],
      cta: "open signal ↗",
      ctaHint: "An experiment somewhere between sound and graphics. Fullscreen, with sound.",
      exitLabel: "← mxsm",
    },
    mask: {
      meta: [
        { key: "TYPE", value: "pin art · glass" },
        { key: "STACK", value: "three.js · webgl" },
      ],
      heading: "/ mask",
      headingGlitch: "// mask",
      ctaHint: "An experiment about inner demons. Drag the mask around, click to flip it.",
      exitLabel: "← mxsm",
    },
    rug: {
      meta: [
        { key: "TYPE", value: "pile · gul · girih" },
        { key: "STACK", value: "symmetry groups · svg" },
      ],
      heading: "/ rug",
      headingGlitch: "// rug",
      ctaHint: "Just an awesome idea that popped into my head. I want everyone to have their own rug. Click to open the one on screen, reweave it and print it.",
    },
    contact: {
      heading: "/ write",
      headingGlitch: "// write",
      hint: "Write to me: a CTO role (remote or hybrid, no relocation), architecture, engineering costs. I read everything and reply myself.",
      localTime: "{time} in Moscow now",
    },
  },
  rugPage: {
    title: "mxsm / rug",
    description: "A rug generator: choose one of six schools, type a word, print the rug on A4 or A3.",
    exitLabel: "← mxsm",
    schools: {
      medallion: {
        name: "Medallion",
      },
      turkmen: {
        name: "Bukhara",
      },
      caucasus: {
        name: "Caucasian",
      },
      kursk: {
        name: "Kursk",
      },
      girih: {
        name: "Girih",
      },
      scene: {
        name: "Pictorial",
      },
    },
    roll: "new",
    glyphs: { blocks: "blocks", ascii: "ascii" },
    print: "print",
    saveSvg: "save svg",
    copyLink: "copy link",
    copied: "copied",
  },
  notFound: {
    line: "There is no such page: it went into the pile.",
    loom: "While you were looking, the loom wove this.",
    openRug: "reweave this rug →",
    home: "← mxsm.me",
  },
  maskPage: {
    title: "mxsm / mask",
    description: "A mask in the browser: pin art on one side, glass on the other.",
    exitLabel: "← mxsm",
    materialsTagline: "glass · dispersion · holographic · glitch · ghost · blood · x-ray · skull",
    scanFace: "scan face",
    uploadObj: "upload .obj",
    objTooLarge: "file too large (max 5 MB)",
    materials: {
      dispersion: "dispersion",
      holo: "holographic",
      glitch: "glitch",
      ghost: "ghost",
      glass: "glass",
      blood: "blood",
      xray: "x-ray",
      skull: "skull",
    },
    loader: {
      initializing: "initializing scene…",
      loadingModel: "loading mask model…",
    },
    scanner: {
      loading: "loading mediapipe…",
      aimFace: "point the camera at your face",
      faceFound: "face detected",
      cameraDenied: "camera access denied: check browser settings",
      cancel: "✕ cancel",
      capture: "● capture",
    },
    seo: {
      title: "mxsm / mask",
      paragraphs: [
        "mxsm/mask is a mask in the browser. Pin art on one side, glass on the other.",
        "Pick a material, scan a face with the camera, or upload an OBJ. Built with Three.js, nothing to install.",
        "Max Ulianov, 2026.",
      ],
    },
  },
  signalPage: {
    title: "mxsm / signal",
    description: "Fullscreen: sound, text, and a tunnel. WebGL and Web Audio.",
    ogDescription: "Sound, text, and a tunnel, fullscreen.",
    seo: {
      title: "mxsm / signal",
      paragraphs: [
        "mxsm/signal is fullscreen in the browser: sound, text, and a tunnel.",
        "WebGL and Web Audio. Click or move the cursor to start. Each visit is different.",
        "Max Ulianov, 2025–2026.",
      ],
    },
  },
  footer: {
    lines: ["m@mxsm.me"],
    home: "home",
    about: "about",
  },
};
