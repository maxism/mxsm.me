import type { Dictionary } from "@/i18n/types";

export const ru: Dictionary = {
  meta: {
    title: "Макс Ульянов — CTPO, MWS AI Agents Platform",
    description:
      "Макс Ульянов, CTPO в MWS AI: платформа для ИИ-агентов. Раньше банк в Ташкенте и запуски спутников. Ещё ковры, маска и подкаст «Шитбастардс».",
    ogDescription: "ИИ-агенты, раньше банк и спутники. Ещё ковры.",
    ogLocale: "ru_RU",
  },
  masthead: {
    name: "Макс Ульянов",
    nameGlitch: "Макс Ульянов",
    langSwitch: "language",
    place: "москва",
  },
  nav: {
    primary: "primary",
    home: "кто",
    about: "о себе",
    plates: {
      currently: "сейчас",
      archive: "было",
      podcast: "подкаст",
      signal: "сигнал",
      mask: "маска",
      rug: "ворс",
      contact: "написать",
    },
  },
  plates: {
    identity: {
      bio: "Айтишник. CTPO в MWS AI, занимаюсь агентами. Живу в Москве.",
      bioEm: "Думаю не только про код, команды и процессы. Ещё подкаст, ковры и маска с внутренними демонами.",
      aboutLink: "about ↗",
    },
    currently: {
      heading: "/ сейчас",
      headingGlitch: "// сейчас",
      and: "и",
      roles: [
        {
          n: "01",
          name: "MWS AI",
          href: "https://mts.ai/",
          facts: [
            { key: "с", value: "декабря 2025" },
            { key: "отвечаю за", value: "AI Agents Platform" },
            { key: "группа", value: "МТС Веб Сервисы" },
          ],
          prose: "Агент — это когда пишешь: «подбери нам с семьёй билеты в театр на выходные», а он находит и сам бронирует. Мы делаем платформу, на которой компании собирают своих агентов и запускают у себя на серверах. Большая часть под NDA.",
          press: {
            lead: "В этом году выкатили",
            items: [
              { label: "ИИ-команду", href: "https://habr.com/ru/companies/mts_ai/articles/1038988/" },
              { label: "версию 4.0", href: "https://bytemag.ru/novye-vozmozhnosti-platformy-ii-agentov-mws-ai-50941/" },
              { label: "контакт-центр", href: "https://corp.cnews.ru/news/line/2026-11-09_mws_ai_vyvela_na_vneshnij_rynok" },
            ],
          },
        },
        {
          n: "02",
          name: "Untitled Team",
          prose: "Когда строили банк, в чатах нам писали: «ребят, мы за вами куда угодно пойдём». Хочу собрать из этих людей сообщество, где делятся опытом и находят работу и прикольные проекты.",
          facts: [
            { key: "с", value: "2025" },
            { key: "роль", value: "сооснователь" },
          ],
        },
      ],
    },
    archive: {
      heading: "/ было",
      headingGlitch: "// было",
      teaser: "С 2010 года, шесть мест, четыре страны.",
      aboutLink: "подробнее на about ↗",
      items: [
        {
          years: "2023 — 25",
          name: "Untitled Bank",
          line: "Co-CEO и CTO. Начинали с идеи, без команды. Наняли больше 100 человек, сделали свой core banking, EMV, 3DS и HSM. Лицензию, под которую строились, отозвали до запуска. Узбекистан.",
        },
        {
          years: "2021 — 23",
          name: "Precious Payload",
          href: "https://www.linkedin.com/company/preciouspayload",
          line: "Сооснователь и CTO. Помогал с самого основания, официально пришёл после первых инвестиций. Там бронируют запуски спутников. ОАЭ.",
        },
        {
          years: "2020 — 21",
          name: "Palebluedot",
          line: "CTO. Мобильные приложения и трекеры привычек, в том числе Fabble, OneSpace, Codewards. ОАЭ.",
        },
        {
          years: "2017 — 18",
          name: "Moeco",
          href: "https://moeco.io/",
          line: "Tech lead, затем co-CTO. Блокчейн-сеть для IoT, раунд $5 млн от Bitfury в 2017. Германия.",
        },
        {
          years: "2015 — 20",
          name: "RentaTeam",
          href: "https://www.rentateam.ru/",
          line: "Сооснователь и CTO. Студия мобильной и веб-разработки: Dodo, Volkswagen, VCV, Timepad. Россия.",
        },
        {
          years: "2010 — 15",
          name: "Минцифры",
          line: "От разработчика до тимлида. Внутренние системы. Россия.",
        },
      ],
    },
    podcast: {
      metaPlate: "04 · ШИТБАСТАРДС",
      metaWith: "mike zharchev",
      metaEpisodes: "{count} эп. · S{season}",
      metaOnAir: "since {since}",
      footTemplate: "Некультурно-разговорный подкаст про жизнь, технологии, музыку и всё подряд. Два ведущих, ноль сценария. С Майком Жарчевым, с {since}.",
      metaFallback: [
        { key: "WITH", value: "mike zharchev" },
        { key: "ON AIR", value: "since mar 2024 · S2" },
      ],
      heading: "ШИТБАСТАРДС",
      headingGlitch: "ШИТБАСТАРДС",
      ticker: "★ ON AIR · ШИТБАСТАРДС · ЖИЗНЬ · ЛЮДИ · S2 · ",
      tickerBrand: "ШИТБАСТАРДС",
      onAir: "ON AIR",
      foot: "Некультурно-разговорный подкаст про жизнь, технологии, музыку и всё подряд. Два ведущих, ноль сценария. С Майком Жарчевым, с марта 2024.",
    },
    signal: {
      meta: [
        { key: "TYPE", value: "звук и текст" },
        { key: "STACK", value: "webgl · web audio" },
      ],
      heading: "/ сигнал",
      headingGlitch: "// сигнал",
      quote: ["Звук", "Текст", "WebGL"],
      metaRows: [
        { key: "stack", value: "WebGL, Web Audio, синтез речи" },
        { key: "origin", value: "с главной" },
        { key: "session", value: "каждый заход отличается" },
      ],
      cta: "открыть сигнал ↗",
      ctaHint: "Эксперимент на стыке звука и графики. На весь экран, со звуком.",
      exitLabel: "← mxsm",
    },
    mask: {
      meta: [
        { key: "TYPE", value: "pin art · glass" },
        { key: "STACK", value: "three.js · webgl" },
      ],
      heading: "/ маска",
      headingGlitch: "// маска",
      ctaHint: "Эксперимент про внутренних демонов. Маску можно крутить, по клику она переворачивается.",
      exitLabel: "← mxsm",
    },
    rug: {
      meta: [
        { key: "TYPE", value: "ворс · гёль · гирих" },
        { key: "STACK", value: "группы симметрии · svg" },
      ],
      heading: "/ ворс",
      headingGlitch: "// ворс",
      ctaHint: "Просто офигенская идея, которая пришла в голову. Хочу, чтобы у каждого был свой ковёр. Клик открывает тот, что на экране, его можно перетканить и распечатать.",
    },
    contact: {
      heading: "/ написать",
      headingGlitch: "// написать",
      hint: "Велкам: роль CTO (удалённо или гибрид, без переезда), архитектура, расходы на разработку. Читаю всё и отвечаю сам.",
      localTime: "в Москве сейчас {time}",
    },
  },
  rugPage: {
    title: "mxsm / rug",
    description: "Генератор советских ковров: ASCII на экране, SVG для печати на A4 или A3.",
    exitLabel: "← mxsm",
    schools: {
      medallion: {
        name: "медальонный",
      },
      turkmen: {
        name: "бухарский",
      },
      caucasus: {
        name: "кавказский",
      },
      kursk: {
        name: "курский",
      },
      girih: {
        name: "гирих",
      },
      scene: {
        name: "сюжетный",
      },
    },
    roll: "новый",
    glyphs: { blocks: "блоки", ascii: "ascii" },
    print: "печать",
    saveSvg: "скачать svg",
    copyLink: "скопировать ссылку",
    copied: "скопировано",
  },
  notFound: {
    line: "Такой страницы нет: она ушла в ворс.",
    loom: "Пока вы искали, станок выткал вот это.",
    openRug: "перетканить этот ковёр →",
    home: "← mxsm.me",
  },
  maskPage: {
    title: "mxsm / mask",
    description: "Маска в браузере: с одной стороны пин-арт, с другой стекло.",
    exitLabel: "← mxsm",
    materialsTagline: "glass · dispersion · holographic · glitch · ghost · blood · x-ray · skull",
    scanFace: "скан лица",
    uploadObj: "загрузить .obj",
    objTooLarge: "файл слишком большой (макс. 5 МБ)",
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
      initializing: "инициализация сцены…",
      loadingModel: "загрузка модели маски…",
    },
    scanner: {
      loading: "загрузка mediapipe…",
      aimFace: "наведите камеру на лицо",
      faceFound: "лицо обнаружено",
      cameraDenied: "нет доступа к камере: проверьте настройки браузера",
      cancel: "✕ отмена",
      capture: "● capture",
    },
    seo: {
      title: "mxsm / mask",
      paragraphs: [
        "mxsm/mask — маска в браузере. С одной стороны пин-арт, с другой стекло.",
        "Можно выбрать материал, отсканировать лицо камерой или загрузить OBJ. Сделано на Three.js, ничего ставить не нужно.",
        "Макс Ульянов, 2026.",
      ],
    },
  },
  signalPage: {
    title: "mxsm / signal",
    description: "Полный экран: звук, текст и тоннель. WebGL и Web Audio.",
    ogDescription: "Звук, текст и тоннель на весь экран.",
    seo: {
      title: "mxsm / signal",
      paragraphs: [
        "mxsm/signal — полный экран в браузере: звук, текст и тоннель.",
        "WebGL и Web Audio. Чтобы начать, кликните или поводите курсором. Каждый заход отличается.",
        "Макс Ульянов, 2025–2026.",
      ],
    },
  },
  footer: {
    lines: ["m@mxsm.me"],
    home: "главная",
    about: "about",
  },
};
