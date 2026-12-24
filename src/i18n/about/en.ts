import type { AboutContent } from "@/i18n/about/types";
import { contacts, SHITBUSTARDS_ORIGIN } from "@/lib/shared-data";

const [github, linkedin, telegram] = contacts;

export const aboutEn: AboutContent = {
  meta: {
    title: "Max Ulianov — about · CTPO, MWS AI Agents Platform",
    description:
      "Max Ulianov runs product and engineering for the MWS AI Agents Platform. Moscow. What he does now, where he worked, and how to reach him.",
    ogDescription: "Who I am, what I do, and where I worked.",
  },
  plate: {
    rows: [
      { key: "DOC", value: "ABOUT · MAX ULIANOV" },
      { key: "ISSUED", value: "dec 2026" },
    ],
    heading: "/\u2009about",
    headingGlitch: "// about",
    lede: "A bit more than the home page.",
  },
  sections: [
    {
      id: "who",
      heading: "/ who",
      paragraphs: [
        "Max Ulianov, @maxism.",
        "I'm an engineer. Software, product, and teams since 2010.",
        [
          { href: "mailto:m@mxsm.me", label: "m@mxsm.me" },
          " is the best address.",
        ],
        "MEPhI, master's degree, 2005–2010. Before that, math and physics school no. 1580.",
      ],
    },
    {
      id: "now",
      heading: "/ now",
      paragraphs: [
        "At MWS AI (formerly MTS AI, part of the MTS group) since December 2025. I came to run an AI search product. We took it to a prototype, did not find product-market fit, and closed it. Now I'm CTPO of the MWS AI Agents Platform: technology and product. Details are under NDA.",
        "Co-founder of Untitled Team since 2025, with Mike Zharchev and Artem Kharchenko. It grew out of Untitled Bank.",
        [
          "Shitbustards podcast, since March 2024: uncivilised and conversational, about life, tech, music and everything else. Co-host Mike Zharchev. ",
          { href: SHITBUSTARDS_ORIGIN, label: "shitbustards.ru" },
          ".",
        ],
        "mxsm/signal is a browser experiment: sound and text in WebGL. It opens from the home page.",
        "mxsm/mask is a mask in the browser. Pin art on one side, glass on the other.",
        [
          { href: "/en/rug", label: "mxsm/rug" },
          " weaves a rug from any word. The same word always weaves the same rug.",
        ],
      ],
    },
    {
      id: "work",
      heading: "/ work",
      paragraphs: [
        "Most of the time I hire people, keep the team together, and follow work through to production.",
        "People: career levels, reviews, conversations with leads, who covers for whom.",
        "Process: pace of work, budgets, incidents, DORA metrics.",
        "Systems: distributed systems, data, mobile, cloud.",
        "Stack depends on the job: Go, Java, Kotlin, Python, TypeScript, React, Vue, Docker, Kubernetes, Postgres, Redis, Kafka.",
      ],
    },
    {
      id: "path",
      heading: "/ path",
      paragraphs: [
        "I've worked in Russia, Germany, the UAE, and Uzbekistan. I'm in Russia again.",
        "Industries: banking (Untitled Bank), space (Precious Payload), IoT (Moeco), a client studio (RentaTeam), government (the Ministry of Digital).",
        "Products: Launch.ctrl, Fabble, OneSpace, Codewards. Through the studio: Dodo, Volkswagen, VCV, Timepad.",
      ],
      note: "Dates for each job are on the home page.",
      link: { href: "/en#plate-03", label: "archive on mxsm.me ↗" },
    },
    {
      id: "talks",
      heading: "/ talks",
      paragraphs: [
        "PLUS-Forum Digital Uzbekistan, May 2025, Tashkent. With Mike Zharchev, on how we built Untitled Bank.",
        "Conversations about everything else are on the Shitbustards podcast.",
      ],
    },
    {
      id: "reach",
      heading: "/ reach",
      paragraphs: [
        [
          "Write to ",
          { href: "mailto:m@mxsm.me", label: "m@mxsm.me" },
          ".",
        ],
        "Worth writing about: a CTO role, mentoring, an architecture review, or engineering costs. I reply myself.",
        [
          { href: github.href, label: "github" },
          " · ",
          { href: linkedin.href, label: "linkedin" },
          " · ",
          { href: telegram.href, label: "telegram" },
          ". Podcast — ",
          { href: SHITBUSTARDS_ORIGIN, label: "shitbustards.ru" },
          ".",
        ],
      ],
    },
  ],
  backLink: "← home",
  archiveLink: { href: "/en#plate-03", label: "where I worked" },
};
