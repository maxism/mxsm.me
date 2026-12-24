import type { AboutContent } from "@/i18n/about/types";
import { contacts, SHITBUSTARDS_ORIGIN } from "@/lib/shared-data";

const [github, linkedin, telegram] = contacts;

export const aboutRu: AboutContent = {
  meta: {
    title: "Макс Ульянов — about · CTPO, MWS AI Agents Platform",
    description:
      "Макс Ульянов, CTPO в MWS AI. Чем занят сейчас, где работал раньше, как связаться.",
    ogDescription: "Кто, чем занят, откуда. Без линкедин-лексики.",
  },
  plate: {
    rows: [
      { key: "DOC", value: "ABOUT · MAX ULIANOV" },
      { key: "ISSUED", value: "dec 2026" },
    ],
    heading: "/\u2009about",
    headingGlitch: "// about",
    lede: "Чуть подробнее, чем на главной.",
  },
  sections: [
    {
      id: "who",
      heading: "/ кто",
      paragraphs: [
        "Макс Ульянов, @maxism.",
        "Айтишник, инженер и математик. В разработке с 2010 года.",
        [
          { href: "mailto:m@mxsm.me", label: "m@mxsm.me" },
          " — сюда лучше всего писать.",
        ],
        "МИФИ, магистратура, 2005–2010. До этого — физматшкола №1580.",
      ],
    },
    {
      id: "now",
      heading: "/ сейчас",
      paragraphs: [
        "В MWS AI (бывшая MTS AI, группа МТС) с декабря 2025. Пришёл делать ИИ-поиск. Сделали прототип, product-market fit не нашли, закрыли. Теперь я CTPO платформы для ИИ-агентов. Большая часть под NDA.",
        "Сооснователь Untitled Team с 2025, вместе с Майком Жарчевым и Артёмом Харченко. Это люди из Untitled Bank. Мы брали не каждого, но каждый оставил след. Хочу собрать из них сообщество профессионалов.",
        [
          "Подкаст «Шитбастардс» с марта 2024: некультурно-разговорный, про жизнь, технологии, музыку и всё подряд. Соведущий — Майк Жарчев. ",
          { href: SHITBUSTARDS_ORIGIN, label: "shitbustards.ru" },
          ".",
        ],
        "mxsm/signal — эксперимент на стыке звука и графики. Открывается с главной.",
        "mxsm/mask — эксперимент про внутренних демонов. С одной стороны пин-арт, с другой стекло.",
        [
          { href: "/rug", label: "mxsm/rug" },
          " ткёт ковёр из слова, которое вы введёте. Его можно распечатать.",
        ],
      ],
    },
    {
      id: "work",
      heading: "/ чем занимаюсь",
      paragraphs: [
        "Большую часть времени нанимаю людей, держу команду и смотрю, как задача доходит до продакшена.",
        "Стек под задачу: Go, Java, Kotlin, Python, TypeScript, React, Vue, Docker, Kubernetes, Postgres, Redis, Kafka.",
      ],
    },
    {
      id: "path",
      heading: "/ откуда",
      paragraphs: [
        "Работал в России, Германии, ОАЭ и Узбекистане. Сейчас снова в России.",
        "Отрасли: банки (Untitled Bank), космос (Precious Payload), IoT (Moeco), заказная разработка (RentaTeam), государство (Минцифры).",
        "Из продуктов: Launch.ctrl, Fabble, OneSpace, Codewards. Через студию — Dodo, Volkswagen, VCV, Timepad.",
      ],
      note: "Даты по местам работы — на главной.",
      link: { href: "/#plate-03", label: "архив на mxsm.me ↗" },
    },
    {
      id: "talks",
      heading: "/ эфиры",
      paragraphs: [
        "PLUS-Forum Digital Uzbekistan, май 2025, Ташкент. Вместе с Майком Жарчевым рассказывали, как собирали Untitled Bank.",
        "Разговоры обо всём остальном — в подкасте «Шитбастардс».",
      ],
    },
    {
      id: "reach",
      heading: "/ связь",
      paragraphs: [
        [
          "Пишите на ",
          { href: "mailto:m@mxsm.me", label: "m@mxsm.me" },
          ".",
        ],
        "Про роль CTO, менторство, архитектуру и расходы на разработку. Читаю всё и отвечаю сам.",
        [
          { href: github.href, label: "github" },
          " · ",
          { href: linkedin.href, label: "linkedin" },
          " · ",
          { href: telegram.href, label: "telegram" },
          ". Подкаст — ",
          { href: SHITBUSTARDS_ORIGIN, label: "shitbustards.ru" },
          ".",
        ],
      ],
    },
  ],
  backLink: "← главная",
  archiveLink: { href: "/#plate-03", label: "где работал" },
};
