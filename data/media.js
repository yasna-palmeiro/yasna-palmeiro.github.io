/* ---------------------------------------------------------------
   MEDIA & PUBLIC ENGAGEMENT
   type: "video" | "press" | "book" | "policy" | "podcast"
   Paste the normal YouTube link — the thumbnail is generated for you.
   --------------------------------------------------------------- */

const MEDIA = [
  {
    year: 2026, type: "video",
    title: "Conversatorio sobre altas temperaturas",
    outlet: "Telecapacitaciones MINSA, Perú",
    url: "https://www.youtube.com/watch?v=jdOxjSln6wU",
    summary: {
      en: "A panel discussion on how health services in Peru can prepare for and respond to extreme heat.",
      es: "Conversatorio sobre cómo los servicios de salud en Perú pueden prepararse y responder al calor extremo."
    }
  },
  {
    year: 2025, type: "video",
    title: "Evidencia global sobre calor, riesgos en sectores productivos y salud ocupacional",
    outlet: { en: "School of Public Health, UC Chile", es: "Escuela de Salud Pública, UC Chile" },
    url: "https://youtu.be/r8m3bSMB-4o",
    summary: {
      en: "A seminar on what the Lancet Countdown evidence means for occupational health in Chile.",
      es: "Seminario sobre qué implica la evidencia del Lancet Countdown para la salud ocupacional en Chile."
    }
  },
  {
    year: 2025, type: "video",
    title: "Health, water and climate change in today's globalisation",
    outlet: "ORAS-CONHU & Copenhagen Institute for Futures Studies",
    url: "https://www.youtube.com/watch?v=Vo9q6f89IlU",
    summary: {
      en: "A webinar on water security, health and climate change in the Andean region.",
      es: "Webinar sobre seguridad hídrica, salud y cambio climático en la región andina."
    }
  },
  {
    year: 2024, type: "press",
    title: "In Chile, huge wildfires have killed at least 131 people — but one village was almost untouched",
    outlet: "The Conversation",
    url: "https://theconversation.com/in-chile-huge-wildfires-have-killed-at-least-131-people-but-one-village-was-almost-untouched-223034",
    summary: {
      en: "Why land use and preparedness made the difference in the deadliest wildfire season in Chile's recent history.",
      es: "Por qué el uso del suelo y la preparación marcaron la diferencia en la temporada de incendios más letal de la historia reciente de Chile."
    }
  },
  {
    year: 2025, type: "press",
    title: "Vision 2030: future adaptation strategies to minimise the impact of climate change on women's sexual, reproductive, maternal and menopausal health",
    outlet: { en: "Economist Impact — expert contribution", es: "Economist Impact — contribución experta" },
    url: "https://impact.economist.com/sustainability/climateadaptationandhealth/womens-health-outcomes",
    summary: ""
  },
  {
    year: 2024, type: "book",
    title: "El viaje de María y Chucao: una oportunidad para comprender la salud planetaria",
    outlet: "Universidad Autónoma de Chile",
    url: "",
    summary: {
      en: "A book introducing planetary health to general and school audiences, co-written with Rodrigo González Tapia.",
      es: "Un libro que acerca la salud planetaria a públicos generales y escolares, escrito junto a Rodrigo González Tapia."
    }
  },
  {
    year: 2025, type: "policy",
    title: "Temperaturas extremas en Chile: desafíos para la salud ocupacional",
    outlet: "Instituto de Salud Pública de Chile",
    url: "https://www.ispch.gob.cl/temperaturas-extremas-en-chile-desafios-para-la-salud-ocupacional/",
    summary: ""
  },
  {
    year: 2024, type: "policy",
    title: "Impacto de las olas de calor en la salud en Chile: evidencia y recomendaciones",
    outlet: "Centro de Políticas Públicas UC",
    url: "https://politicaspublicas.uc.cl/publicacion/impacto-de-las-olas-de-calor-en-la-salud-en-chile-evidencia-y-recomendaciones/",
    summary: ""
  },
  {
    year: 2022, type: "policy",
    title: { en: "Lancet Countdown policy briefs for Chile (2019, 2021, 2022)", es: "Policy briefs del Lancet Countdown para Chile (2019, 2021, 2022)" },
    outlet: "The Lancet Countdown on Health and Climate Change",
    url: "https://www.lancetcountdown.org/resources/",
    summary: {
      en: "Three national policy briefs translating Lancet Countdown findings into recommendations for Chile.",
      es: "Tres policy briefs nacionales que traducen los hallazgos del Lancet Countdown en recomendaciones para Chile."
    }
  }
];
