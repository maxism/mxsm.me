import type { Dictionary } from "@/i18n/types";

export const ru: Dictionary = {
  meta: {
    title: "Макс Ульянов — CTPO, MWS AI Agents Platform",
    description:
      "Макс Ульянов отвечает за продукт и разработку MWS AI Agents Platform. Раньше: банк, который закрылся до открытия, софт для запуска спутников и IoT. Ведёт подкаст «Шитбастардс».",
    ogDescription: "Продукт и разработка MWS AI Agents Platform.",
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
      bio: "CTPO MWS AI Agents Platform: отвечаю и за продукт, и за разработку. Живу в Москве.",
      bioEm: "Раньше: софт для запуска спутников, датчики для грузов и банк, который закрылся до открытия.",
      aboutLink: "about ↗",
    },
    currently: {
      heading: "/ сейчас",
      headingGlitch: "// сейчас",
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
          prose: "Платформа для компаний, которые запускают ИИ-агентов в своём контуре. Продукт здесь и есть технология, поэтому решаю и за то, и за другое. Детали под NDA.",
          press: {
            heading: "в новостях",
            items: [
              {
                date: "дек 2026",
                label: "Высший балл в трёх категориях «Кругов Громова», в одной на двоих",
                href: "https://mts.ai/product/ai-agents-platform/",
              },
              {
                date: "ноя 2026",
                label: "Решение для контакт-центров вышло на внешний рынок",
                href: "https://corp.cnews.ru/news/line/2026-11-09_mws_ai_vyvela_na_vneshnij_rynok",
              },
              {
                date: "окт 2026",
                label: "Версия 4.0: логи сессий, поиск по сканам",
                href: "https://bytemag.ru/novye-vozmozhnosti-platformy-ii-agentov-mws-ai-50941/",
              },
              {
                date: "май 2026",
                label: "ИИ-команда: агенты, которые собирают агентов",
                href: "https://habr.com/ru/companies/mts_ai/articles/1038988/",
              },
            ],
          },
        },
        {
          n: "02",
          name: "Untitled Team",
          prose: "Люди из Untitled Bank. Пока тихо.",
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
      teaser: "С 2010 года: шесть мест, четыре страны. Банк, космос, IoT, студия, госсектор.",
      aboutLink: "подробнее на about ↗",
      items: [
        {
          years: "2023 — 25",
          name: "Untitled Bank",
          line: "Co-CEO и CTO. Свой core banking, а ещё EMV, 3DS и HSM. Лицензию, под которую его строили, отозвали до запуска. Узбекистан.",
        },
        {
          years: "2021 — 23",
          name: "Precious Payload",
          href: "https://www.linkedin.com/company/preciouspayload",
          line: "Сооснователь и CTO. SaaS для спутниковых миссий. ОАЭ.",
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
      ctaHint: "На весь экран, со звуком. Начнётся от клика или движения мыши.",
      exitLabel: "← mxsm",
    },
    mask: {
      meta: [
        { key: "TYPE", value: "pin art · glass" },
        { key: "STACK", value: "three.js · webgl" },
      ],
      heading: "/ маска",
      headingGlitch: "// маска",
      ctaHint: "Маску можно крутить, а по клику переворачивать: с одной стороны пин-арт, с другой стекло.",
      exitLabel: "← mxsm",
    },
    rug: {
      meta: [
        { key: "TYPE", value: "ворс · гёль · гирих" },
        { key: "STACK", value: "группы симметрии · svg" },
      ],
      heading: "/ ворс",
      headingGlitch: "// ворс",
      ctaHint: "Каждые несколько секунд ткётся новый ковёр: одна из шести школ, свой сид. Клик открывает тот, что на экране, и его можно перетканить и распечатать.",
    },
    contact: {
      heading: "/ написать",
      headingGlitch: "// написать",
      hint: "Пишите про роль CTO, разбор архитектуры или расходы на разработку. Письма читаю сам.",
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
