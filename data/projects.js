/* ---------------------------------------------------------------
   PROJECTS — current work first.
   current: true puts the project on the home page.
   Bilingual fields:  { en: "English", es: "Español" }
   --------------------------------------------------------------- */

const PROJECTS = [
  {
    current: true,
    years: { en: "2025–present", es: "2025–actualidad" },
    role: { en: "Principal Investigator", es: "Investigadora principal" },
    title: {
      en: "Making a silent killer visible: catalysing policy action to protect school students' health and wellbeing from extreme heat in Latin America",
      es: "Making a silent killer visible: impulsar acción política para proteger la salud y el bienestar de estudiantes escolares frente al calor extremo en América Latina"
    },
    funder: "Wellcome Trust",
    amount: "",
    summary: {
      en: "A regional programme generating evidence on how extreme heat affects school students, and translating it into policy action across Latin America.",
      es: "Un programa regional que genera evidencia sobre cómo el calor extremo afecta a estudiantes escolares y la traduce en acción política en América Latina."
    }
  },
  {
    current: true,
    years: { en: "2026–present", es: "2026–actualidad" },
    role: { en: "Co-investigator", es: "Coinvestigadora" },
    title: "Red Internacional de Ciencia, Tecnología, Investigación e Innovación en Cambio Climático y Salud",
    funder: "PROCIENCIA, Perú",
    amount: "",
    summary: {
      en: "An international network strengthening research capacity on climate change and health across the region.",
      es: "Una red internacional que fortalece las capacidades de investigación en cambio climático y salud en la región."
    }
  },
  {
    current: true,
    years: { en: "2026–present", es: "2026–actualidad" },
    role: { en: "Consultant", es: "Consultora" },
    title: "The Lancet Countdown: Tracking Progress on Health and Climate Change",
    funder: "Lancet Countdown",
    amount: "",
    summary: {
      en: "Advising on indicators for health adaptation, planning and resilience in the global annual report.",
      es: "Asesoría en indicadores de adaptación, planificación y resiliencia en salud para el informe anual global."
    }
  },
  {
    current: true,
    years: { en: "2024–present", es: "2024–actualidad" },
    role: { en: "Researcher", es: "Investigadora" },
    title: {
      en: "Heat and health supplement, Regional GEOHealth Hub centred in Peru",
      es: "Suplemento de calor y salud, Regional GEOHealth Hub con sede en Perú"
    },
    funder: "Fogarty International Center, NIH — CLIMA, Universidad Peruana Cayetano Heredia",
    amount: "",
    summary: {
      en: "Leading the heat-and-health strand, analysing population exposure to extreme temperatures in Peru.",
      es: "Lidero la línea de calor y salud, analizando la exposición poblacional a temperaturas extremas en Perú."
    }
  },
  {
    current: true,
    years: "2026",
    role: { en: "Member, Climate & Health Working Group", es: "Miembro, Grupo de Trabajo en Clima y Salud" },
    title: "Climate Research Forum",
    funder: "Oxford Sustainable Law Programme",
    amount: "",
    summary: ""
  },
  {
    current: false,
    years: "2024–2026",
    role: { en: "Research Fellow, Working Group 2", es: "Research fellow, Grupo de Trabajo 2" },
    title: "The Lancet Countdown: Tracking Progress on Health and Climate Change",
    funder: "Lancet Countdown",
    amount: "",
    summary: {
      en: "Developed and wrote indicators on health adaptation, planning and resilience for the global annual report.",
      es: "Desarrollé y redacté indicadores sobre adaptación, planificación y resiliencia en salud para el informe anual global."
    }
  },
  {
    current: false,
    years: "2025–2026",
    role: { en: "Expert lead", es: "Líder experta" },
    title: { en: "Climate and Health national report", es: "Informe nacional de Clima y Salud" },
    funder: { en: "Ministry of Science, Technology, Knowledge and Innovation, Chile", es: "Ministerio de Ciencia, Tecnología, Conocimiento e Innovación, Chile" },
    amount: "",
    summary: {
      en: "Leading the scientific content of Chile's national assessment on climate change and health.",
      es: "Lidero el contenido científico de la evaluación nacional de Chile sobre cambio climático y salud."
    }
  },
  {
    current: false,
    years: "2024–2025",
    role: { en: "Principal Investigator", es: "Investigadora principal" },
    title: "Cambio climático: olas de calor y prevención de la salud de las personas trabajadoras",
    funder: "DICTUC – Asociación Chilena de Seguridad (ACHS 318-2024)",
    amount: "",
    summary: {
      en: "Evidence and workplace guidance on protecting workers from extreme heat in Chile.",
      es: "Evidencia y orientaciones para proteger a las personas trabajadoras del calor extremo en Chile."
    }
  },
  {
    current: false,
    years: "2024–2025",
    role: { en: "Consultant", es: "Consultora" },
    title: {
      en: "Development of information sheets for updated heat–health action guidance",
      es: "Desarrollo de fichas informativas para la guía actualizada de acción calor–salud"
    },
    funder: { en: "World Health Organization, European Region", es: "Organización Mundial de la Salud, Región Europea" },
    amount: "", summary: ""
  },
  {
    current: false,
    years: "2024–2025",
    role: { en: "Consultant", es: "Consultora" },
    title: {
      en: "Health and climate change in Latin America and the Caribbean: understanding the potential burden of disease associated with current and future climate risks",
      es: "Salud y cambio climático en América Latina y el Caribe: comprender la carga de enfermedad potencial asociada a riesgos climáticos actuales y futuros"
    },
    funder: { en: "Inter-American Development Bank", es: "Banco Interamericano de Desarrollo" },
    amount: "", summary: ""
  },
  {
    current: false,
    years: "2024–2025",
    role: { en: "Consultant", es: "Consultora" },
    title: {
      en: "Understanding climate-resilient health systems in Latin America and the Caribbean",
      es: "Comprender los sistemas de salud resilientes al clima en América Latina y el Caribe"
    },
    funder: { en: "Pan American Health Organization", es: "Organización Panamericana de la Salud" },
    amount: "", summary: ""
  },
  {
    current: false,
    years: "2022–2023",
    role: { en: "Principal Investigator and project manager", es: "Investigadora principal y jefa de proyecto" },
    title: {
      en: "Communities of practice and transdisciplinary research in climate and health in Latin America and the Caribbean",
      es: "Comunidades de práctica e investigación transdisciplinaria en clima y salud en América Latina y el Caribe"
    },
    funder: { en: "Wellcome Trust, via Centro de Políticas Públicas UC", es: "Wellcome Trust, vía Centro de Políticas Públicas UC" },
    amount: "",
    summary: ""
  },
  {
    current: false,
    years: "2022–2023",
    role: { en: "Consultant", es: "Consultora" },
    title: "Health at a Glance: Latin America and the Caribbean 2023",
    funder: { en: "World Bank / OECD", es: "Banco Mundial / OCDE" },
    amount: "", summary: ""
  },
  {
    current: false,
    years: "2022",
    role: { en: "Consultant", es: "Consultora" },
    title: { en: "Extreme heat in Latin America", es: "Calor extremo en América Latina" },
    funder: { en: "American Red Cross", es: "Cruz Roja Americana" },
    amount: "", summary: ""
  }
];
