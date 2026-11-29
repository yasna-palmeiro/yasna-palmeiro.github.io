/* ---------------------------------------------------------------
   PUBLICATIONS
   type: "article" | "chapter" | "book" | "report" | "brief"
   Set featured: true to pin an item to the home page.
   Your surname is bolded automatically — no need to mark it.
   --------------------------------------------------------------- */

const PUBLICATIONS = [
  {
    year: 2026, type: "article", featured: true,
    authors: "Romanello, M., Walawender, M., Israelsson, J., Hasan, M. M., Battaglia, F., Dutta, A., Hsu, S.-C., Orgen, P., Palmeiro-Silva, Y., et al.",
    title: "The 2026 report of the Lancet Countdown on health and climate change: a decade of escalating health harms and a decisive moment for all",
    venue: "The Lancet",
    url: "https://doi.org/10.1016/S0140-6736(26)01779-4"
  },
  {
    year: 2026, type: "article", featured: true,
    authors: "Palmeiro-Silva, Y., Checkley, W., Steenland, K., Hartinger, S. M.",
    title: "Historical population exposure to temperature extremes in Peru: evidence for health adaptation in a changing climate",
    venue: "Environmental Research Letters",
    url: "https://doi.org/10.1088/1748-9326/aec311",
    corresponding: true
  },
  {
    year: 2026, type: "book",
    authors: "Palmeiro-Silva, Y., Martínez, V., Venegas, N.",
    title: "Interconectados: el vínculo entre la Tierra y nuestra salud",
    venue: "Ediciones Universidad Autónoma de Chile · ISBN 978-956-417-209-5",
    url: "https://doi.org/10.32457/e5a97z58"
  },
  {
    year: 2026, type: "article",
    authors: "Valdés-Velásquez, A., Llerena-Cayo, C., Ossio Tord, C., Sánchez-Aizcorbe Hennings, V., Mercado Yufra, T., Postigo, J. C., Blanco-Villafuerte, L., Palmeiro-Silva, Y., Pinilla-Roncancio, M., Hartinger, S. M.",
    title: "Interlinking pathways and impacts between climate change, ecosystems and human health",
    venue: "Environmental Research Letters",
    url: "https://doi.org/10.1088/1748-9326/aea351"
  },
  {
    year: 2026, type: "article", featured: true,
    authors: "Palmeiro-Silva, Y., Hess, J., Ebi, K.",
    title: "Seasonal forecasts as public health tools: preparing Latin America for the 2026 El Niño",
    venue: "PLOS Global Public Health",
    url: "https://doi.org/10.1371/journal.pgph.0006570",
    corresponding: true
  },
  {
    year: 2026, type: "article", featured: true,
    authors: "Palmeiro-Silva, Y., Ebi, K., Green, C., Park, H., Flomo, A., Hess, J.",
    title: "From global political agreement to public health practice: operationalising the Belém Adaptation Indicators for health",
    venue: "Environmental Research Letters",
    url: "https://doi.org/10.1088/1748-9326/ae6674",
    corresponding: true
  },
  {
    year: 2026, type: "article", featured: true,
    authors: "Palmeiro-Silva, Y., Llerena-Cayo, C., Bauhoff, S., Ebi, K., Giudice, C., Herrera, C., Hess, J., Padilla, Z., Polson, K., Vela-Clavo, Z., Buss, D., Hartinger, S.",
    title: "Exploring progress, challenges and opportunities for climate-resilient and low-carbon health systems in Latin America and the Caribbean: a mixed-methods study",
    venue: "Revista de Saúde Pública",
    url: "https://doi.org/10.11606/s1518-8787.2026060007430",
    corresponding: true
  },
  {
    year: 2026, type: "article",
    authors: "Palmeiro-Silva, Y., Nyamwanza, A., Vu, A.",
    title: "Participatory research and community engagement in climate and health research",
    venue: "Bulletin of the World Health Organization",
    url: "https://cdn.who.int/media/docs/default-source/bulletin/online-first/blt.25.294164.pdf?sfvrsn=4c32c97b_3",
    corresponding: true
  },
  {
    year: 2026, type: "article",
    authors: "Izcue, J., Palmeiro-Silva, Y.",
    title: "A systematic review on how environmental sustainability and social responsibility food labels influence consumers' food choices and purchasing decisions",
    venue: "Public Health Nutrition",
    url: "https://doi.org/10.1017/S1368980026101979",
    corresponding: true
  },
  {
    year: 2026, type: "report",
    authors: "Vilasau, R., Albornoz, C., Palmeiro, Y.",
    title: "Medidas preventivas para la protección de la salud en trabajos con exposición a altas temperaturas",
    venue: "Instituto de Salud Pública de Chile",
    url: ""
  },
  {
    year: 2025, type: "article", featured: true,
    authors: "Romanello, M., Walawender, M., Hsu, S.-C., Moskeland, A., Palmeiro-Silva, Y., et al.",
    title: "The 2025 report of the Lancet Countdown on health and climate change",
    venue: "The Lancet",
    url: "https://doi.org/10.1016/S0140-6736(25)01919-1"
  },
  {
    year: 2025, type: "article", featured: true,
    authors: "Hartinger, S., Palmeiro-Silva, Y., et al.",
    title: "The 2025 report of the Lancet Countdown on health and climate change: Latin America",
    venue: "The Lancet Regional Health – Americas",
    url: "https://doi.org/10.1016/j.lana.2025.101276"
  },
  {
    year: 2025, type: "article", featured: true,
    authors: "Palmeiro-Silva, Y., Chandler, R. E., Kelman, I.",
    title: "Estimating the effects of temperature on mortality and hospitalisations under RCP2.6 and RCP8.5 scenarios in the short and long term by region in Chile: a modelling study",
    venue: "The Lancet Regional Health – Americas",
    url: "https://doi.org/10.1016/j.lana.2025.101151",
    corresponding: true
  },
  {
    year: 2025, type: "article",
    authors: "Palmeiro-Silva, Y., Llerena-Cayo, C., Blanco-Villafuerte, L., Rojas-Rueda, D., Borchers Arriagada, N., Vela-Clavo, Z., de Camargo, T., Rusticucci, M., Valdés-Velásquez, A., Hartinger, S.",
    title: "The Amazon ablaze: health impacts and policy imperatives of wildfires in South America in 2024",
    venue: "The Lancet Regional Health – Americas",
    url: "https://doi.org/10.1016/j.lana.2025.101160"
  },
  {
    year: 2025, type: "article",
    authors: "Chau, P. H., Yu, T., Hu, Y., Palmeiro Silva, Y., Gilder, E., Cole, M., Ngunyulu, R., Lin, C.",
    title: "Preparedness of nurses for climate change: questionnaire development and preliminary validation",
    venue: "International Journal of Nursing Studies Advances",
    url: "https://doi.org/10.1016/j.ijnsa.2025.100337"
  },
  {
    year: 2025, type: "article",
    authors: "Palmeiro-Silva, Y., Llerena, C., Risso, A., Blanco, L., Saliva, S., Hartinger, S.",
    title: "Advancing evidence on climate- and health-centred solutions: the role of research in sustainable and climate-resilient development in Latin America",
    venue: "Trends in Health Sciences",
    url: "https://doi.org/10.47626/ths-2025-0001",
    corresponding: true
  },
  {
    year: 2025, type: "article",
    authors: "Palmeiro-Silva, Y., Rivera, F., Hartinger, S.",
    title: "Climate change and health within the Sendai Framework for Disaster Risk Reduction: opportunities and challenges",
    venue: "International Journal of Disaster Risk Science",
    url: "https://doi.org/10.1007/s13753-024-00610-5",
    corresponding: true
  },
  {
    year: 2025, type: "article",
    authors: "Padilla-Fortunatti, C., Palmeiro-Silva, Y., Ovalle-Meneses, V., Abaitua-Pizarro, M., Espinoza-Acuña, J., Bustamante-Troncoso, C., Rojas-Silva, N.",
    title: "Relationship between perceived stress and health literacy on family satisfaction among family members of critically ill patients: a multicentre exploratory study",
    venue: "Intensive and Critical Care Nursing",
    url: "https://doi.org/10.1016/j.iccn.2024.103895"
  },
  {
    year: 2025, type: "chapter",
    authors: "Rekers, R., de Araujo, M., Daly, T., Andrade, P., Gerbaldo, M., Jamrozik, E., Palmeiro Silva, Y., Yabar, C., Luna, F.",
    title: "Defining research priorities on climate-sensitive infectious disease justice for South America",
    venue: "Climate Change and Health: Perspectives from Developing Countries (Springer, Cham)",
    url: "https://doi.org/10.1007/978-3-031-93177-2_13"
  },
  {
    year: 2024, type: "article", featured: true,
    authors: "Palmeiro-Silva, Y., Aravena-Contreras, R., Izcue, J., González, R., Kelman, I.",
    title: "Climate-related health impact indicators for public health surveillance in a changing climate: a systematic review and local suitability analysis",
    venue: "The Lancet Regional Health – Americas 38:100854",
    url: "https://doi.org/10.1016/j.lana.2024.100854",
    corresponding: true
  },
  {
    year: 2024, type: "article",
    authors: "Romanello, M., Walawender, M., Hsu, S.-C., Moskeland, A., Palmeiro-Silva, Y., et al.",
    title: "The 2024 report of the Lancet Countdown on health and climate change: facing record-breaking threats from delayed action",
    venue: "The Lancet 404(10465)",
    url: "https://doi.org/10.1016/S0140-6736(24)01822-1"
  },
  {
    year: 2024, type: "article",
    authors: "Hartinger, S., Palmeiro-Silva, Y., Llerena-Cayo, C., Blanco-Villafuerte, L., et al.",
    title: "The 2023 Latin America report of the Lancet Countdown on health and climate change: the imperative for health-centred climate-resilient development",
    venue: "The Lancet Regional Health – Americas 33:100746",
    url: "https://doi.org/10.1016/j.lana.2024.100746"
  },
  {
    year: 2024, type: "book",
    authors: "Palmeiro Silva, Y., González Tapia, R.",
    title: "El viaje de María y Chucao: una oportunidad para comprender la salud planetaria",
    venue: "Universidad Autónoma de Chile · ISBN 978-956-417-025-1",
    url: ""
  },
  {
    year: 2024, type: "report",
    authors: "Palmeiro-Silva, Y., Bocher, M., Chandler, R. E., Cifuentes, L., Valdivia, G.",
    title: "Impacto de las olas de calor en la salud en Chile: evidencia y recomendaciones",
    venue: "Centro de Políticas Públicas UC, Chile",
    url: "https://politicaspublicas.uc.cl/publicacion/impacto-de-las-olas-de-calor-en-la-salud-en-chile-evidencia-y-recomendaciones/"
  },
  {
    year: 2023, type: "article",
    authors: "Palmeiro-Silva, Y., Yglesias-González, M., Blanco-Villafuerte, L., Canal-Solis, K., Castillo Neyra, R., Fernández-Guzmán, D., Helo Sarmiento, J., Lavarello, R., Lescano, A. G., Melo, O., Paz Soldán, V. A., Rojas-Rueda, D., Romanello, M., Salas, M. F., Takahashi, B., Valcárcel, A., Buss, D., Hartinger, S.",
    title: "The Lancet Countdown South America: increasing health opportunities by identifying the gaps in health and climate change research",
    venue: "The Lancet Regional Health – Americas 26:100605",
    url: "https://doi.org/10.1016/j.lana.2023.100605"
  },
  {
    year: 2023, type: "article", featured: true,
    authors: "Palmeiro-Silva, Y., Lescano, A., Flores, E., Astorga, Y., Rojas, L., Chávez, M., Mora-Rivera, W., Hartinger, S.",
    title: "Identifying gaps on health impacts, exposures and vulnerabilities to climate change on human health and wellbeing in South America: a scoping review",
    venue: "The Lancet Regional Health – Americas 26:100580",
    url: "https://doi.org/10.1016/j.lana.2023.100580",
    corresponding: true
  },
  {
    year: 2023, type: "article",
    authors: "Paz-Soldán, V., Valcárcel, A., Canal-Solis, K., Miranda-Chacón, Z., Palmeiro-Silva, Y., Hartinger, M., Suárez-Linares, A., Falla-Valdez, V., Intimayta-Escalante, C., Lehoucq, M., Pretell, A., Castillo-Neyra, R.",
    title: "A critical analysis of national plans for climate adaptation for health in South America",
    venue: "The Lancet Regional Health – Americas 26:100604",
    url: "https://doi.org/10.1016/j.lana.2023.100604"
  },
  {
    year: 2023, type: "article",
    authors: "Hartinger, S., Yglesias-González, M., Blanco, L., Palmeiro-Silva, Y., et al.",
    title: "The 2022 report of the Lancet Countdown South America on health and climate change: trust the science. Now that we know, we must act",
    venue: "The Lancet Regional Health – Americas",
    url: ""
  },
  {
    year: 2023, type: "chapter",
    authors: "Palmeiro, Y., Plaza Reneses, T., Velenyi, E. V., Herrera, C. A.",
    title: "Climate change and health: strengthening health systems to promote better health in Latin America and the Caribbean",
    venue: "Health at a Glance: Latin America and the Caribbean 2023, OECD / World Bank",
    url: "https://doi.org/10.1787/532b0e2d-en"
  },
  {
    year: 2023, type: "chapter",
    authors: "Islam, S., Ahmed, S., Greiner, R., Sarker, S., Akasaki, M., Khanom, M., Blundred, D., Cozzi-Lepri, A., Palmeiro-Silva, Y.",
    title: "COVID-19: online not distant — MSc students' feedback on an alternative approach to teaching research methods and introduction to statistics",
    venue: "Teaching Biostatistics in Medicine and Allied Health Sciences (Springer Nature) · ISBN 978-3-031-26009-4",
    url: "",
    corresponding: true
  },
  {
    year: 2023, type: "chapter",
    authors: "Silva Santa Cruz, I., Palmeiro-Silva, Y.",
    title: "Cambio climático y salud",
    venue: "Salud Global: el escenario actual y perspectivas a futuro (Ed. Catalonia) · ISBN 978-956-415-005-5",
    url: ""
  },
  {
    year: 2023, type: "article",
    authors: "Padilla Fortunatti, C., Rojas Silva, N., Palmeiro Silva, Y., Molina Canales, D., González Veloso, G., Espinoza Acuña, J., Dubó Castellón, A.",
    title: "Association between psychosocial factors and satisfaction with communication in family members of ICU patients during the COVID-19 pandemic: an exploratory cross-sectional study",
    venue: "Intensive and Critical Care Nursing",
    url: "https://doi.org/10.1016/j.iccn.2023.103386"
  },
  {
    year: 2022, type: "article",
    authors: "Yglesias-González, M., Palmeiro-Silva, Y., Sergeeva, M., Cortés, S., Hurtado, A., Buss, D., Hartinger, S.",
    title: "Code red for health response in Latin America and the Caribbean: enhancing peoples' health through climate action",
    venue: "The Lancet Regional Health – Americas",
    url: "https://doi.org/10.1016/j.lana.2022.100248"
  },
  {
    year: 2022, type: "brief",
    authors: "Palmeiro-Silva, Y., Achondo, B., Melo, O.",
    title: "Lancet Countdown policy brief for Chile 2022",
    venue: "The Lancet Countdown on Health and Climate Change",
    url: "https://www.lancetcountdown.org/resources/",
    corresponding: true
  },
  {
    year: 2021, type: "article",
    authors: "Palmeiro-Silva, Y., Ferrada, M. T., Silva, I., Ramírez, J.",
    title: "Global environmental change and planetary health in the curriculum of undergraduate health professionals in Latin America: a review",
    venue: "The Lancet Planetary Health 5(S17)",
    url: "https://doi.org/10.1016/S2542-5196(21)00101-7",
    corresponding: true
  },
  {
    year: 2021, type: "article",
    authors: "Palmeiro-Silva, Y., Ferrada, M. T., Ramírez, J., Silva, I.",
    title: "Climate change and environmental health in undergraduate health degrees in Latin America",
    venue: "Revista de Saúde Pública 55(17)",
    url: "https://doi.org/10.11606/s1518-8787.2021055002891",
    corresponding: true
  },
  {
    year: 2021, type: "article",
    authors: "Bátiz, L. F., Palmeiro-Silva, Y., Rice, G. E., Monteiro, L. J., Galaburda, A. M., Romero, R., Choolani, M. A., Wyneken, U., Orellana, P., Illanes, S. E.",
    title: "Maternal exposure to a high-magnitude earthquake during pregnancy influences pre-reading skills in early childhood",
    venue: "Scientific Reports 11:9244",
    url: ""
  },
  {
    year: 2021, type: "article",
    authors: "Tapia-Muñoz, T., González-Santa Cruz, A., Clarke, H., Morris, W., Palmeiro-Silva, Y., Allel, K.",
    title: "COVID-19 attributed mortality and ambient temperature: a global ecological study using a two-stage regression model",
    venue: "Pathogens and Global Health",
    url: "https://doi.org/10.1080/20477724.2021.2007336"
  },
  {
    year: 2021, type: "article",
    authors: "Palmeiro-Silva, Y., Weinstein-Oppenheimer, C., Henríquez-Roldán, C. F., Bangdiwala, S. I.",
    title: "Alfabetización estadística y comunicación de riesgo para la vacunación contra la COVID-19: una revisión de alcance",
    venue: "Revista Panamericana de Salud Pública 45:e108",
    url: "https://doi.org/10.26633/RPSP.2021.108"
  },
  {
    year: 2021, type: "article",
    authors: "Bangdiwala, S., Gómez, A., Monsalves, M., Palmeiro-Silva, Y.",
    title: "Statistical considerations when communicating health risks: experiences from Canada, Chile, Ecuador and England facing COVID-19",
    venue: "Social and Health Sciences Journal 19(1)",
    url: ""
  },
  {
    year: 2021, type: "brief",
    authors: "Palmeiro-Silva, Y., Reyes Paecke, S., Sauma Santis, E., Moya Osorio, J.",
    title: "Lancet Countdown policy brief for Chile 2021",
    venue: "The Lancet Countdown on Health and Climate Change",
    url: "https://www.lancetcountdown.org/resources/",
    corresponding: true
  },
  {
    year: 2020, type: "article",
    authors: "Palmeiro-Silva, Y., Cifuentes, L., Cortés, S., Olivares, M., Silva, I.",
    title: "La amenaza del cambio climático a la salud de la población y la necesidad urgente de actuar",
    venue: "Revista Médica de Chile 148(11):1652–1658",
    url: "https://www.scielo.cl/scielo.php?script=sci_arttext&pid=S0034-98872020001101652",
    corresponding: true
  },
  {
    year: 2020, type: "article",
    authors: "Palmeiro-Silva, Y., Aravena, R. I., Ossio, L., Parro, J.",
    title: "Effects of daily consumption of an aqueous dispersion of free-phytosterol nanoparticles on individuals with metabolic syndrome: a randomised, double-blind, placebo-controlled clinical trial",
    venue: "Nutrients 12(8):2392",
    url: "https://doi.org/10.3390/nu12082392",
    corresponding: true
  },
  {
    year: 2020, type: "article",
    authors: "Concha-Gutiérrez, C., Rivas-Riveros, E., Espinoza-Quiroz, P., Palmeiro-Silva, Y.",
    title: "Factores sociodemográficos y clínicos asociados a la satisfacción usuaria de cuidadores en un hospital pediátrico de alta complejidad",
    venue: "Revista Chilena de Salud Pública 24(1)",
    url: "https://doi.org/10.5354/0719-5281.2020.57584",
    corresponding: true
  },
  {
    year: 2020, type: "report",
    authors: "Silva, I., Palmeiro-Silva, Y.",
    title: "La salud pública de Chile en el contexto global: oportunidades que deja la pandemia de COVID-19",
    venue: "Centro de Estudios del Desarrollo, Informe N.º 1382",
    url: ""
  },
  {
    year: 2019, type: "brief",
    authors: "Palmeiro-Silva, Y., Cifuentes, L., Cortés, S.",
    title: "Lancet Countdown policy brief for Chile 2019",
    venue: "The Lancet Countdown on Health and Climate Change",
    url: "https://www.lancetcountdown.org/resources/",
    corresponding: true
  },
  {
    year: 2018, type: "article",
    authors: "Palmeiro-Silva, Y., Orellana, P., Venegas, P., Dobierzewska, A., Varas-Godoy, M., Norwitz, E., Rice, G., Osorio, E., Illanes, S.",
    title: "Association between natural disaster and perinatal outcomes: a Chilean register-based study 2009–2010",
    venue: "PLOS ONE",
    url: "https://doi.org/10.1371/journal.pone.0191340"
  },
  {
    year: 2017, type: "article",
    authors: "Padilla, C., Palmeiro-Silva, Y.",
    title: "Effort–reward imbalance and burnout among ICU nursing staff: a cross-sectional study",
    venue: "Nursing Research 66(5):410–416",
    url: "",
    corresponding: true
  },
  {
    year: 2016, type: "article",
    authors: "Correa, P. J., Palmeiro, Y., Soto, M. J., Ugarte, C., Illanes, S.",
    title: "Etiopathogenesis, prediction and prevention of pre-eclampsia",
    venue: "Hypertension in Pregnancy 35(3):280–294",
    url: ""
  },
  {
    year: 2016, type: "article",
    authors: "Caradeux, J., Serra, R., Palmeiro, Y., Correa, P., Valenzuela, I., Olguín, J., Montenegro, L., Nien, J., Osorio, E., Illanes, S.",
    title: "Correlation between maternal characteristics during early pregnancy, fetal growth rate and newborn weight in healthy pregnancies",
    venue: "Gynecologic and Obstetric Investigation 81(1):1–5",
    url: ""
  },
  {
    year: 2016, type: "article",
    authors: "Varas-Godoy, M., Monteiro, L., Correa, P., Monckeberg, M., Valenzuela, I., Chaparro, A., Acuña, S., Palmeiro, Y., Illanes, S.",
    title: "Addition of human placental lactogen cell-free fetal RNA as a marker of placental dysfunction may improve prediction of pre-eclampsia",
    venue: "Pregnancy Hypertension 6(3):167",
    url: ""
  },
  {
    year: 2016, type: "article",
    authors: "Illanes, S., Larrea, R., Correa, P., Venegas, P., Varas-Godoy, M., Monckeberg, M., Valenzuela, I., Palmeiro, Y., Chaparro, A.",
    title: "Early evaluation of myocardial dysfunction in women with a history of pre-eclampsia: the role of speckle tracking",
    venue: "Pregnancy Hypertension 6(3):228",
    url: ""
  },
  {
    year: 2015, type: "article",
    authors: "Padilla, C., Palmeiro, Y.",
    title: "Effort–reward imbalance among ICU nurses",
    venue: "Revista Chilena de Medicina Intensiva 30(3):155",
    url: ""
  }
];
