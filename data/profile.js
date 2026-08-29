/* ---------------------------------------------------------------
   PROFILE — who you are, where you work, what you work on.

   Bilingual fields look like this:   { en: "English", es: "Español" }
   A plain "string" is used as-is in both languages.
   --------------------------------------------------------------- */

const PROFILE = {
  name: "Yasna Palmeiro Silva",

  credentials: {
    en: "PhD in Global Health | MPH | Registered Nurse | FHEA",
    es: "Doctora en Salud Global | Magíster en Salud Pública | Enfermera | FHEA"
  },

  // One or two paragraphs. This is the first thing people read.
  bio: {
    en: [
      "I am a global health researcher working at the interface of climate change, population health and public policy. My work analyses climate and health data, including indicators, projections and evidence, informing decision makers — with a particular focus on Latin America and the Caribbean.",
      "I lead research on extreme heat and health, climate-related health surveillance indicators, and climate-resilient health systems. I work with multiple global organisations, including the Lancet Countdown on health and climate change, the World Health Organization, the Pan American Health Organization, the World Bank and the Inter-American Development Bank.",
      "I trained as a nurse at Pontificia Universidad Católica de Chile, hold postgraduate diplomas in Biostatistics and Public Policy and a Master of Public Health from Universidad de Chile, and completed a PhD in Global Health at University College London. I have held postdoctoral positions at University College London and the University of Washington."
    ],
    es: [
      "Soy investigadora en salud global y trabajo en la intersección entre cambio climático, salud poblacional y políticas públicas. Mi trabajo analiza datos climáticos y sanitarios —indicadores, proyecciones y evidencia— para informar a quienes toman decisiones, con especial foco en América Latina y el Caribe.",
      "Lidero investigación sobre calor extremo y salud, indicadores de vigilancia sanitaria asociados al clima y sistemas de salud resilientes al clima. Colaboro con múltiples organizaciones globales, entre ellas el Lancet Countdown on health and climate change, la Organización Mundial de la Salud, la Organización Panamericana de la Salud, el Banco Mundial y el Banco Interamericano de Desarrollo.",
      "Soy enfermera por la Universidad Católica de Chile, diplomada en Bioestadística y en Políticas Públicas, Magíster en Salud Pública por la Universidad de Chile y Doctora en Salud Global por University College London. Tengo experiencia postdoctoral en University College London y en la University of Washington."
    ]
  },

  orcid: "0000-0001-6664-1079",
  orcidUrl: "https://orcid.org/0000-0001-6664-1079",

  // Links containing REPLACE_ME stay hidden until you fill them in.
  links: [
    { label: "Email", url: "mailto:ypalmeiro@uc.cl" },
    { label: "ORCID", url: "https://orcid.org/0000-0001-6664-1079" },
    { label: "Google Scholar", url: "https://scholar.google.com/citations?user=REPLACE_ME" },
    { label: "LinkedIn", url: "https://www.linkedin.com/in/REPLACE_ME" },
    { label: "Bluesky", url: "https://bsky.app/profile/REPLACE_ME" }
  ],

  positions: [
    {
      role: { en: "International researcher and consultant in climate and health", es: "Investigadora y consultora internacional en clima y salud" },
      org: { en: "Independent, since July 2026", es: "Independiente, desde julio de 2026" },
      place: { en: "Worldwide", es: "Internacional" }
    },
    {
      role: { en: "Honorary Research Fellow", es: "Investigadora honoraria" },
      org: "Institute for Global Health, University College London",
      place: { en: "London, UK", es: "Londres, Reino Unido" }
    },
    {
      role: { en: "Adjunct Researcher", es: "Investigadora adjunta" },
      org: "Pontificia Universidad Católica de Chile",
      place: "Santiago, Chile"
    },
    {
      role: { en: "Corresponding Researcher", es: "Investigadora corresponsal" },
      org: "Centro Latinoamericano de Excelencia en Cambio Climático y Salud (CLIMA), Universidad Peruana Cayetano Heredia",
      place: { en: "Lima, Peru", es: "Lima, Perú" }
    }
  ],

  education: [
    {
      years: "2018–2024",
      degree: { en: "PhD in Global Health", es: "Doctorado en Salud Global" },
      org: { en: "University College London, UK", es: "University College London, Reino Unido" },
      detail: {
        en: "Thesis: Population health indicators of climate change impacts and health outcomes under RCP2.6 and RCP8.5 scenarios in Chile",
        es: "Tesis: Indicadores de salud poblacional de impactos del cambio climático y resultados en salud bajo escenarios RCP2.6 y RCP8.5 en Chile"
      }
    },
    {
      years: "2021",
      degree: { en: "Postgraduate Diploma in Public Policy", es: "Diplomado en Políticas Públicas" },
      org: "Pontificia Universidad Católica de Chile", detail: ""
    },
    {
      years: "2016",
      degree: { en: "Postgraduate Diploma in Biostatistics", es: "Diplomado en Bioestadística" },
      org: "Universidad de Los Andes, Chile", detail: ""
    },
    {
      years: "2013–2015",
      degree: { en: "Master of Public Health", es: "Magíster en Salud Pública" },
      org: "Universidad de Chile",
      detail: {
        en: "Thesis: Development of an influenza-like illness prediction model associated with environmental variables, Temuco, Chile",
        es: "Tesis: Desarrollo de un modelo predictivo de enfermedad tipo influenza asociado a variables ambientales, Temuco, Chile"
      }
    },
    {
      years: "2006–2011",
      degree: { en: "Nursing (Hons), Registered Nurse", es: "Enfermería (con distinción), Enfermera" },
      org: "Pontificia Universidad Católica de Chile", detail: ""
    }
  ],

  researchAreas: [
    {
      title: { en: "Extreme heat and health", es: "Calor extremo y salud" },
      summary: {
        en: "Quantifying how heatwaves and rising temperatures translate into mortality, hospitalisations and lost working capacity — and what protects people, from schools to workplaces.",
        es: "Cuantificar cómo las olas de calor y el aumento de temperatura se traducen en mortalidad, hospitalizaciones y pérdida de capacidad laboral, y qué protege a las personas, desde las escuelas hasta los lugares de trabajo."
      },
      keywords: {
        en: ["heatwaves", "excess mortality", "occupational health", "schools"],
        es: ["olas de calor", "exceso de mortalidad", "salud ocupacional", "escuelas"]
      }
    },
    {
      title: { en: "Climate and health indicators", es: "Indicadores de clima y salud" },
      summary: {
        en: "Designing and testing indicators that public health surveillance systems can sustain, from the Lancet Countdown to the operationalisation of the Belém Adaptation Indicators.",
        es: "Diseñar y evaluar indicadores que los sistemas de vigilancia en salud pública puedan sostener, desde el Lancet Countdown hasta la operacionalización de los Indicadores de Adaptación de Belém."
      },
      keywords: {
        en: ["surveillance", "monitoring", "Lancet Countdown", "adaptation metrics"],
        es: ["vigilancia", "monitoreo", "Lancet Countdown", "métricas de adaptación"]
      }
    },
    {
      title: { en: "Climate-resilient health systems", es: "Sistemas de salud resilientes al clima" },
      summary: {
        en: "Assessing how prepared health systems in Latin America and the Caribbean are for a changing climate, and what adaptation planning looks like in practice.",
        es: "Evaluar qué tan preparados están los sistemas de salud de América Latina y el Caribe frente al cambio climático, y cómo se ve la planificación de la adaptación en la práctica."
      },
      keywords: {
        en: ["adaptation", "health policy", "LAC", "low-carbon care"],
        es: ["adaptación", "política sanitaria", "ALC", "atención baja en carbono"]
      }
    },
    {
      title: { en: "Health projections under climate scenarios", es: "Proyecciones de salud bajo escenarios climáticos" },
      summary: {
        en: "Statistical and epidemiological modelling of future health outcomes under RCP and SSP scenarios, with an emphasis on methods that are reproducible and locally relevant.",
        es: "Modelación estadística y epidemiológica de resultados en salud bajo escenarios RCP y SSP, con énfasis en métodos reproducibles y pertinentes al contexto local."
      },
      keywords: {
        en: ["time series", "modelling", "RCP/SSP", "R"],
        es: ["series de tiempo", "modelación", "RCP/SSP", "R"]
      }
    },
    {
      title: { en: "Planetary health education and transdisciplinary research", es: "Educación en salud planetaria e investigación transdisciplinaria" },
      summary: {
        en: "Building capacity across health professions and research communities, including communities of practice for climate and health in Latin America.",
        es: "Fortalecer capacidades en las profesiones de la salud y en las comunidades de investigación, incluidas comunidades de práctica en clima y salud en América Latina."
      },
      keywords: {
        en: ["curriculum", "capacity building", "communities of practice"],
        es: ["currículo", "fortalecimiento de capacidades", "comunidades de práctica"]
      }
    }
  ],

  memberships: [
    { years: { en: "2023–present", es: "2023–actualidad" }, text: { en: "Member, International Society of Environmental Epidemiology (ISEE)", es: "Miembro, International Society of Environmental Epidemiology (ISEE)" } },
    { years: { en: "2021–present", es: "2021–actualidad" }, text: { en: "Founding member, Sociedad Chilena de Salud Planetaria", es: "Socia fundadora, Sociedad Chilena de Salud Planetaria" } },
    { years: "2020–2021", text: "Fellow of the Royal Statistical Society" },
    { years: { en: "2016–present", es: "2016–actualidad" }, text: { en: "Member, John Snow Society", es: "Miembro, John Snow Society" } },
    { years: "2017", text: { en: "Member, International Network of Evidence Based Nursing", es: "Miembro, International Network of Evidence Based Nursing" } }
  ],

  awards: [
    {
      year: "2025",
      title: "Making the health impacts of climate change visible",
      org: "Wellcome Trust",
      detail: { en: "Principal Investigator", es: "Investigadora principal" }
    },
    {
      year: "2024",
      title: "Cambio climático: olas de calor y prevención de la salud de las personas trabajadoras",
      org: "SUSESO / Asociación Chilena de Seguridad (ACHS 318-2024)",
      detail: { en: "Principal Investigator", es: "Investigadora principal" }
    },
    {
      year: "2024",
      title: { en: "Prospective healthcare workers' insights on food waste reduction", es: "Percepciones de futuros profesionales de la salud sobre la reducción de desperdicio alimentario" },
      org: "U21 Health Sciences",
      detail: { en: "Supervisor", es: "Supervisora" }
    },
    {
      year: "2023",
      title: { en: "Statistical approaches for estimating excess mortality in the 2017 and 2019 Chilean heatwaves", es: "Métodos estadísticos para estimar el exceso de mortalidad en las olas de calor de 2017 y 2019 en Chile" },
      org: "London Mathematical Society Bursary",
      detail: ""
    },
    {
      year: "2022",
      title: { en: "Communities of practice for transdisciplinary research and action in climate change and health in Latin America and the Caribbean", es: "Comunidades de práctica para la investigación y acción transdisciplinaria en cambio climático y salud en América Latina y el Caribe" },
      org: "Wellcome Trust",
      detail: { en: "Principal Investigator", es: "Investigadora principal" }
    },
    {
      year: "2022",
      title: { en: "Second place, best presentation", es: "Segundo lugar, mejor presentación" },
      org: "I Congreso Internacional de Doctorado en Enfermería, Universidad de los Andes", detail: ""
    },
    {
      year: "2021",
      title: "Fellow of the Higher Education Academy (FHEA)",
      org: { en: "Advance HE, UK", es: "Advance HE, Reino Unido" }, detail: ""
    },
    {
      year: "2021",
      title: { en: "Award for Amazing Support Staff (nominated)", es: "Award for Amazing Support Staff (nominada)" },
      org: "Student Choice Awards, UCL", detail: ""
    },
    {
      year: "2021",
      title: { en: "Incorporating climate change, environmental health and planetary health into undergraduate nursing curricula in Latin America", es: "Incorporación de cambio climático, salud ambiental y salud planetaria en el currículo de pregrado de enfermería en América Latina" },
      org: { en: "Sigma Phi Mu Chapter, UK", es: "Sigma Phi Mu Chapter, Reino Unido" },
      detail: ""
    },
    {
      year: "2018",
      title: { en: "PhD scholarship", es: "Beca de doctorado" },
      org: "CONICYT–ANID, Chile",
      detail: ""
    },
    {
      year: "2017",
      title: { en: "Integrating Evidence-Based Practice across the undergraduate nursing curriculum", es: "Integración de la práctica basada en evidencia en el currículo de pregrado de enfermería" },
      org: { en: "Teaching Innovation Centre, Universidad de Los Andes", es: "Centro de Innovación Docente, Universidad de Los Andes" },
      detail: ""
    },
    {
      year: "2016",
      title: { en: "Correlation between maternal characteristics, foetal growth and birth weight in normal pregnancies in Chile", es: "Correlación entre características maternas, crecimiento fetal y peso al nacer en embarazos normales en Chile" },
      org: "Fundación Banmédica, Chile", detail: ""
    },
    {
      year: "2015",
      title: { en: "Development of a new product based on nano-phytosterols for metabolic syndrome (15COTE46282)", es: "Desarrollo de un nuevo producto basado en nanofitoesteroles para el síndrome metabólico (15COTE46282)" },
      org: "CORFO, Chile",
      detail: ""
    }
  ],

  teaching: {
    en: [
      "Postgraduate course “Planetary Health and Transdiscipline”, School of Nursing, UC Chile (2025)",
      "GEOHealth Hub course “Introduction to time series analysis for health sciences”, Universidad Peruana Cayetano Heredia (2025)",
      "Postgraduate diploma “Diplomado en Cambio Climático”, UC Chile (2025)",
      "Modules on climate change and health, research methods and statistics, UCL Institute for Global Health and Institute of Neurology (2018–2023)",
      "Evidence-Based Practice, Research Methods, Public Health, Biostatistics and Epidemiology, Universidad de Los Andes (2014–2018)"
    ],
    es: [
      "Curso de postgrado “Salud Planetaria y Transdisciplina”, Escuela de Enfermería, UC Chile (2025)",
      "Curso GEOHealth Hub “Introducción al análisis de series de tiempo para ciencias de la salud”, Universidad Peruana Cayetano Heredia (2025)",
      "Diplomado en Cambio Climático, UC Chile (2025)",
      "Módulos de cambio climático y salud, métodos de investigación y estadística, UCL Institute for Global Health e Institute of Neurology (2018–2023)",
      "Práctica basada en evidencia, métodos de investigación, salud pública, bioestadística y epidemiología, Universidad de Los Andes (2014–2018)"
    ]
  },

  supervision: {
    en: [
      "Co-director of doctoral thesis, PhD in Integrative Biology, Universidad Veracruzana, Mexico (2024–present)",
      "MSc supervision, UCL Institute for Global Health (2019/20–2025/26): eight students across Global Health, Health Economics and Decision Science"
    ],
    es: [
      "Codirección de tesis doctoral, Doctorado en Biología Integrativa, Universidad Veracruzana, México (2024–actualidad)",
      "Supervisión de tesis de magíster, UCL Institute for Global Health (2019/20–2025/26): ocho estudiantes en Salud Global y en Economía de la Salud y Ciencias de la Decisión"
    ]
  },

  peerReview: "Lancet Regional Health – Americas | International Journal of Epidemiology | IPCC AR6 Working Group II | Pan American Journal of Public Health | Nursing and Health Sciences | Nursing Research | International Journal of Disaster Risk Science | Climate Resilience and Sustainability | Revista Médica Clínica Las Condes",

  languages: [
    { name: { en: "Spanish", es: "Español" }, level: { en: "Native", es: "Nativo" } },
    { name: { en: "English", es: "Inglés" }, level: { en: "Advanced (C1)", es: "Avanzado (C1)" } },
    { name: { en: "Portuguese", es: "Portugués" }, level: { en: "Intermediate", es: "Intermedio" } },
    { name: { en: "Italian", es: "Italiano" }, level: { en: "Basic", es: "Básico" } },
    { name: { en: "French", es: "Francés" }, level: { en: "Basic (reading)", es: "Básico (lectura)" } }
  ],

  cvUrl: "assets/cv.pdf"
};
