import type { ClinicalCase } from "../types";

/** Casos clínicos adicionales (v0.4.1): el segundo caso de cada sistema. */
export const CASES_EXTRA: ClinicalCase[] = [
  {
    id: "caso2-celular",
    systemId: "celular",
    title: "Crisis de dolor en un joven",
    vignette:
      "Hombre de 19 años con dolor intenso en brazos y piernas, ictericia ligera y esplenomegalia. El dolor apareció tras deshidratación por un partido de fútbol. Refiere crisis previas similiares desde la infancia y una tía con «anemia rara».",
    vitals: "PA 108/66 mmHg · FC 104 lpm · FR 20 rpm · T 37.8 °C · SpO₂ 93 %",
    findings: [
      "Anemia hemolítica con reticulocitos altos y esplenomegalia",
      "Frotis: drepanocitos en forma de hoz y dianocitos",
      "Electroforesis de hemoglobina: HbS presente",
      "Dolor óseo difuso sin trauma",
    ],
    steps: [
      {
        q: "¿Qué le ocurre al eritrocito en la crisis?",
        options: [
          "La HbS polimeriza al desoxigenarse y deforma el glóbulo en hoz rígida",
          "Pierde su membrana por defecto de espectrina",
          "Es destruido por anticuerpos anti-Rh",
          "Aumenta su contenido de hierro y se vuelve esférico",
        ],
        answer: 0,
        why: "La hemoglobina S polimeriza cuando hay desoxigenación, acidosis o deshidratación: el eritrocito se torna falciforme, rígido y ocluye capilares. El defecto de espectrina da esferocitosis (sin HbS) y anti-Rh da hemólisis inmune.",
      },
      {
        q: "¿Por qué la deshidratación precipitó el episodio?",
        options: [
          "Porque sube la temperatura corporal directamente",
          "Porque aumenta la concentración de HbS y favorece su polimerización",
          "Porque produce trombocitopenia",
          "Porque inhibe la eritropoyetina",
        ],
        answer: 1,
        why: "La deshidratación concentra la hemoglobina intracelular y acidifica, ambos factores que aceleran la polimerización de la HbS. La temperatura alta contribuye poco sin deshidratación; no hay trombocitopenia ni inhibición de EPO como mecanismo de la crisis.",
      },
      {
        q: "¿Cuál es una medida de fondo que reduce las crisis?",
        options: [
          "Transfusiones diarias para toda la vida",
          "Hidroxiurea, hidratación y vacunación contra encapsulados",
          "Esplenectomía inmediata en todas las crisis",
          "Reposo absoluto sin analgesia",
        ],
        answer: 1,
        why: "La hidroxiurea aumenta la HbF y reduce crisis; la hidratación y las vacunas (neumococo, Haemophilus) previenen complicaciones. Las transfusiones se usan en indicaciones específicas, no a diario; la esplenectomía no es tratamiento de la crisis, y la analgesia es esencial.",
      },
    ],
    closure:
      "Enfermedad de células falciformes (homocigosis HbS) con crisis vaso-oclusiva. El manejo agudo es hidratación, analgesia, oxígeno si hay hipoxemia y vigilancia de síndrome torácico agudo; el de fondo incluye hidroxiurea, vacunas y penicilina profiláctica por asplenia funcional. La anemia hemolítica crónica explica la ictericia y la esplenomegalia.",
    takeaway:
      "HbS: desoxigenarse/deshidratarse = hoz rígida = oclusión y dolor. La hidroxiurea y la hidratación son la defensa de fondo.",
    source: "Guyton 12e, cap. 33 · Ross 8e, cap. 10",
  },
  {
    id: "caso2-musculoesqueletico",
    systemId: "musculoesqueletico",
    title: "Piernas aplastadas tras un sismo",
    vignette:
      "Hombre de 34 años rescatado 6 horas después de un derrumbe con aplastamiento de ambos muslos. Llega somnoliento, con orina escasa y oscura.",
    vitals: "PA 92/58 mmHg · FC 126 lpm · FR 24 rpm · T 36.2 °C",
    findings: [
      "Muslos tensos, edematizados y dolorosos",
      "CK muy elevada; potasio 6.8 mEq/L",
      "Orina marrón con mioglobina; creatinina en ascenso",
      "Calcio sérico bajo",
    ],
    steps: [
      {
        q: "¿Qué mecanismo explica el daño renal?",
        options: [
          "Lesión glomerular por anticuerpos",
          "Mioglobina liberada por rabdomiólisis que obstruye y es tóxica para los túbulos",
          "Exceso de aldosterona",
          "Obstrucción ureteral por cálculos",
        ],
        answer: 1,
        why: "La destrucción muscular (rabdomiólisis) libera mioglobina, que precipita en el túbulo y genera daño oxidativo (coloración marrón de la orina), sobre todo con hipovolemia. No es un mecanismo inmunitario ni hormonal.",
      },
      {
        q: "¿Por qué el potasio está tan alto y por qué es peligroso?",
        options: [
          "Porque la insulina lo sube",
          "Porque el músculo destruido libera K⁺ y puede desencadenar arritmias",
          "Porque el riñón lo conserva por aldosterona alta",
          "Porque el calcio lo desplaza desde el hueso",
        ],
        answer: 1,
        why: "Las células musculares contienen casi todo el potasio corporal: al lisarse, el K⁺ pasa a la sangre y puede producir arritmias fatales. La insulina lo BAJA, no lo sube, y aquí la aldosterona no está alta como causa.",
      },
      {
        q: "¿Cuál es la conducta inicial más adecuada?",
        options: [
          "Reposición agresiva de líquidos y tratamiento del potasio (con diálisis si es refractario o hay anuria)",
          "Restringir líquidos para evitar edema",
          "Dar calcio intravenoso como tratamiento definitivo del potasio",
          "Esperar a que la orina se aclare sola",
        ],
        answer: 0,
        why: "La reanimación con volumen diluye la mioglobina en el túbulo y sostiene la perfusión; el potasio alto se combate con calcio (protección cardiaca), insulina-glucosa, broncodilatadores y diálisis si hay anuria o refractariedad. Restringir líquidos o esperar empeora el daño.",
      },
    ],
    closure:
      "Rabdomiólisis traumática con lesión renal aguda y hipercalemia. El pilar es la rehidratación precoz (iniciada incluso en el rescate), vigilancia de potasio y creatinina, y diálisis si la función renal no se recupera. La hipocalcemia por depósito de calcio en el músculo lesionado suele ser transitoria.",
    takeaway:
      "Músculo aplastado → mioglobina + K⁺ → riñón y corazón en riesgo: hidratar y vigilar potasio primero.",
    source: "Guyton 12e, cap. 26 · Ross 8e, cap. 8",
  },
  {
    id: "caso2-tegumentario",
    systemId: "tegumentario",
    title: "Quemadura que se infecta",
    vignette:
      "Mujer de 40 años con quemadura por agua caliente en antebrazo y dorso de la mano de 3 días de evolución, cubierta con un trapo. Presenta fiebre, dolor creciente y secreción parduzca.",
    vitals: "PA 118/72 mmHg · FC 108 lpm · FR 20 rpm · T 38.6 °C",
    findings: [
      "Área eritematosa con ampollas rotas y exudado verdoso",
      "Bordes elevados y calor local",
      "Leucocitos 16 000 con neutrofilia",
      "Cultivo: Staphylococcus aureus y Pseudomonas",
    ],
    steps: [
      {
        q: "¿Por qué las quemaduras se infectan con tanta facilidad?",
        options: [
          "Porque la pérdida de la barrera epidérmica expone la dermis y elimina la protección mecánica e inmunitaria",
          "Porque el calor esteriliza la herida para siempre",
          "Porque el estrato córneo se engrosa y atrapa bacterias",
          "Porque aumenta la queratinización protectora",
        ],
        answer: 0,
        why: "La quemadura destruye el estrato córneo y la barrera, deja tejido necrótico rico en proteínas y suprime la inmunidad local: ambiente ideal para colonización e invasión. El calor no esteriliza de forma permanente y el córneo se PIERDE, no se engrosa.",
      },
      {
        q: "¿Qué capa de la piel se lesionó si hay ampollas y dolor intenso?",
        options: [
          "Solo el estrato córneo",
          "Epidermis completa y dermis superficial (quemadura de segundo grado)",
          "Hipodermis completa con insensibilidad",
          "Músculo subyacente",
        ],
        answer: 1,
        why: "Ampollas con dolor conservado indican 2.º grado (epidermis y dermis superficial). El 1.er grado es eritema sin ampollas, el 3.er grado destruye toda la dermis con insensibilidad, y el músculo queda solo en quemaduras profundas.",
      },
      {
        q: "¿Cuál es el paso más correcto en una quemadura infectada de este tamaño?",
        options: [
          "Limpieza con agua y jabón, desbridamiento suave y apósito estéril con seguimiento",
          "Aplicar pasta de dientes y taparla con trapo",
          "Romper todas las ampollas con aguja casera",
          "Dejar la herida al aire sin limpiar",
        ],
        answer: 0,
        why: "La limpieza suave, el desbridamiento del tejido necrótico y un apósito estéril reducen la carga bacteriana y permiten la epitelización; con fiebre y signos de infección puede requerir antibiótico. Pastas caseras y trapos contaminan más, y abrir ampollas sin técnica aumenta el riesgo.",
      },
    ],
    closure:
      "Quemadura de segundo grado infectada. Con la barrera perdida, la infección puede progresar a celulitis u sepsis, por lo que importan la limpieza, los apósitos estériles y, si hay signos sistémicos, antibióticos guiados por cultivo. La vacunación antitetánica se revisa siempre.",
    takeaway:
      "Quemadura = barrera rota = puerta de infección. Limpiar, desbridar y cubrir estéril; fiebre exige antibiótico.",
    source: "Ross 8e, cap. 15 · Guyton 12e, cap. 74",
  },
  {
    id: "caso2-sangre-inmune",
    systemId: "sangre-inmune",
    title: "Urticaria y colapso tras el mariscos",
    vignette:
      "Joven de 22 años que 15 minutos después de comer camarones presenta urticaria generalizada, hinchazón de labios, dificultad para respirar y sensación de desmayo. Nunca había tenido una reacción así.",
    vitals: "PA 78/44 mmHg · FC 130 lpm · FR 30 rpm · SpO₂ 89 %",
    findings: [
      "Urticaria y angioedema facial",
      "Sibilancias espiratorias difusas",
      "Hipotensión con taquicardia",
      "Antecedente personal de rinitis alérgica",
    ],
    steps: [
      {
        q: "¿Qué mecanismo inmunitario desencadenó el cuadro?",
        options: [
          "IgE unida a mastocitos y basófilos que liberan histamina y leucotrienos",
          "Inmunocomplejos IgG depositados en el riñón",
          "Lisis por células T citotóxicas",
          "Déficit de complemento",
        ],
        answer: 0,
        why: "Es hipersensibilidad tipo I: el alérgeno entrecruza IgE en mastocitos, que degranulan liberando histamina y leucotrienos. Los inmunocomplejos (tipo III) y la citotoxicidad T (tipo IV) son mecanismos distintos y más lentos.",
      },
      {
        q: "¿Por qué hay hipotensión y broncoespasmo a la vez?",
        options: [
          "Porque la histamina vasodilata y aumenta la permeabilidad capilar, y los leucotrienos contraen el bronquio",
          "Porque el mas positivo produce vasoconstricción",
          "Porque la IgE bloquea los receptores beta",
          "Porque hay hemólisis masiva",
        ],
        answer: 0,
        why: "La misma degranulación produce vasodilatación y extravasación (choque distributivo) y broncoconstricción. No hay vasoconstricción ni hemólisis como mecanismo principal.",
      },
      {
        q: "¿Cuál es el tratamiento de primera línea de la anafilaxia?",
        options: [
          "Adrenalina intramuscular inmediata",
          "Antihistamínico oral y observación",
          "Corticoide intravenoso solo",
          "Salbutamol inhalado exclusivo",
        ],
        answer: 0,
        why: "La adrenalina IM es lo único que revierte simultáneamente el broncoespasmo y el choque (alfa vasoconstricción, beta broncodilatación); los antihistamínicos y corticoides son adyuvantes, no primera línea.",
      },
    ],
    closure:
      "Anafilaxia por mariscos (hipersensibilidad IgE). El tratamiento es adrenalina IM precoz, oxígeno, líquidos y vigilancia; debe educarse al paciente sobre evitación y llevar autoadrenalina. La reacción puede bifásica en horas siguientes.",
    takeaway:
      "Anafilaxia = IgE + mastocito → histamina: adrenalina IM primero, antihistamínico después.",
    source: "Guyton 12e, cap. 34 · Ross 8e, cap. 14",
  },
  {
    id: "caso2-cardiovascular",
    systemId: "cardiovascular",
    title: "Presión que no duele pero daña",
    vignette:
      "Mujer de 52 años asintomática que acude a chequeo. Su padre tuvo «derrame» a los 60. Toma poco tratamiento para la presión «porque se siente bien», y camina 1 km con disnea moderada.",
    vitals: "PA 168/104 mmHg (repetida) · FC 84 lpm · IMC 31",
    findings: [
      "Fondo de ojo con arterias estrechadas",
      "ECG: hipertrofia ventricular izquierda",
      "Colesterol LDL alto; glucosa en ayuno 108 mg/dL",
      "Creatinina 1.1 mg/dL; proteinuria leve",
    ],
    steps: [
      {
        q: "¿Por qué una presión alta «silenciosa» daña órganos?",
        options: [
          "Porque la presión elevada crónica lesiona el endotelio y acelera la aterosclerosis y la hipertrofia cardiaca",
          "Porque el corazón se detiene de golpe",
          "Porque la sangre se vuelve más viscosa",
          "Porque el riñón deja de filtrar al instante",
        ],
        answer: 0,
        why: "La hipertensión crónica daña el endotelio, produce arteriosclerosis, hipertrofia ventricular izquierda y nefroesclerosis: el daño es lento y silencioso, no súbito. La viscosidad o parada cardiaca no son el mecanismo.",
      },
      {
        q: "¿Qué órgano blanco ya muestra daño en esta paciente?",
        options: [
          "Solo el hígado",
          "Corazón (hipertrofia), retina (arterias estrechas) y riñón (proteinuria leve)",
          "Únicamente el ojo",
          "Ninguno: es normal tener 168/104",
        ],
        answer: 1,
        why: "El ECG (hipertrofia), el fondo de ojo y la proteinuria muestran daño de corazón, retina y riñón respectivamente; 168/104 mmHg es hipertensión de grado 2, nunca normal. El hígado no es el órgano blanco típico de la hipertensión.",
      },
      {
        q: "¿Qué medidas de manejo son razonables?",
        options: [
          "Solo bajar la sal y esperar",
          "Dieta, ejercicio, bajar peso y tratamiento antihipertensivo (p. ej., IECA/ARA-II o calcioantagonista) con control de metas",
          "Suspender toda actividad física",
          "Tratar solo cuando aparezca dolor",
        ],
        answer: 1,
        why: "Las medidas de estilo de vida más el fármaco indicado reducen el riesgo cardiovascular; con daño de órgano ya se necesita tratamiento farmacológico. Esperar síntomas es un error: la hipertensión duele poco y daña mucho.",
      },
    ],
    closure:
      "Hipertensión arterial esencial de grado 2 con daño de órgano blanco (corazón, retina y riñón). El manejo combina cambios de estilo de vida y fármacos con metas de presión, además de control de lípidos y glucosa. La clave es que la ausencia de síntomas no significa ausencia de daño.",
    takeaway:
      "La hipertensión no duele: hipertrofia el corazón, estrecha la retina y daña el riñón. Se mide y se trata, no se espera a sentirla.",
    source: "Guyton 12e, cap. 19 · Moore 9e, cap. 1",
  },
  {
    id: "caso2-respiratorio",
    systemId: "respiratorio",
    title: "Silbidos que no dejan dormir",
    vignette:
      "Mujer de 26 años con antecedente de rinitis alérgica que en temporada de polen presenta sibilancias nocturnas, tos seca y disnea al subir escaleras. Ha usado salbutamol varias veces al día.",
    vitals: "PA 118/70 mmHg · FC 102 lpm · FR 24 rpm · SpO₂ 94 %",
    findings: [
      "Espiración prolongada con sibilancias difusas",
      "Espirometría: VEF1 bajo con reversibilidad tras broncodilatador",
      "Eosinófilos elevados; IgE total alta",
      "Rinoscopia con mucosa pálida edematosa",
    ],
    steps: [
      {
        q: "¿Qué mecanismo explica el cuadro?",
        options: [
          "Inflamación bronquial crónica con hiperreactividad, moco y broncoconstricción",
          "Obstrucción fija por cartílago traqueal",
          "Derrame pleural bilateral",
          "Destrucción alveolar por enfisema",
        ],
        answer: 0,
        why: "El asma es inflamación crónica de la vía aérea con hiperreactividad bronquial, edema, moco y espasmo del músculo liso: reversible. La obstrucción fija, el derrame y el enfisema no muestran reversibilidad con broncodilatador.",
      },
      {
        q: "¿Qué hallazgo confirma la reversibilidad?",
        options: [
          "VEF1 que mejora tras el broncodilatador",
          "Sibilancias ausentes",
          "Radiografía normal",
          "IgE alta aislada",
        ],
        answer: 0,
        why: "La prueba clave es el aumento del VEF1 tras un agonista beta: demuestra obstrucción reversible. La radiografía normal es común en el asma y la IgE alta solo sugiere atopia.",
      },
      {
        q: "¿Qué ajuste de tratamiento es el más adecuado?",
        options: [
          "Solo salbutamol de rescate y nada más",
          "Corticoide inhalado de control (más broncodilatador de rescate) y evitar el alérgeno",
          "Antibiótico de amplio espectro",
          "Oxígeno domiciliario permanente",
        ],
        answer: 1,
        why: "El pilar del control es el corticoide inhalado que trata la inflamación; el salbutamol solo alivia. Los antibióticos no tratan asma y el oxígeno permanente no está indicado en este caso.",
      },
    ],
    closure:
      "Asma atópica con rinitis alérgica asociada. El tratamiento escalonado se basa en corticoides inhalados con broncodilatadores de rescate, además de control ambiental y de la rinitis. El mal control nocturno y el uso excesivo de rescate indican necesidad de escalar.",
    takeaway:
      "Asma = inflamación + hiperreactividad reversible: el corticoide inhalado controla, el salbutamol solo alivia.",
    source: "Guyton 12e, cap. 42 · Ross 8e, cap. 19",
  },
  {
    id: "caso2-digestivo",
    systemId: "digestivo",
    title: "Vómito con sangre en un hombre que bebía",
    vignette:
      "Hombre de 55 años con cirrosis conocida por alcohol, que acude por hematemesis abundante. Su abdomen está aumentado, tiene ictericia y palmas enrojecidas.",
    vitals: "PA 88/54 mmHg · FC 122 lpm · FR 22 rpm · T 36.9 °C",
    findings: [
      "Esplenomegalia y ascitis",
      "Plaquetas 78 000; INR 1.9; bilirrubina alta; albúmina baja",
      "Varices esofágicas en endoscopia",
      "Telangiectasias y eritema palmar",
    ],
    steps: [
      {
        q: "¿Por qué sangró tan abundante?",
        options: [
          "Por úlcera duodenal"
          ,
          "Por hipertensión portal que dilata las varices esofágicas en la anastomosis porto-sistémica",
          "Por trombocitopenia aislada",
          "Por gastritis erosiva exclusivamente",
        ],
        answer: 1,
        why: "La cirrosis eleva la resistencia al flujo portal: la sangre busca vías alternas por las venas esofágicas, que se dilatan como varices y rompen con presión alta. La úlcera y la gastritis pueden sangrar, pero la variz explica la magnitud con cirrosis.",
      },
      {
        q: "¿Por qué tiene plaquetas bajas e INR alto?",
        options: [
          "Por destrucción medular por alcohol y esplenomegalia (plaquetas), y por falla sintética hepática de factores (INR)",
          "Por hemólisis autoinmune exclusiva",
          "Por consumo de vitamina C",
          "Por hipersplenismo sin relación con la cirrosis",
        ],
        answer: 0,
        why: "El hiperesplenismo secuestra plaquetas y el hígado cirrótico sintetiza menos factores de coagulación (INR alto). La hemólisis no es el mecanismo principal ni falta vitamina C.",
      },
      {
        q: "¿Qué medidas iniciales son prioritarias?",
        options: [
          "Reanimación con volumen cauteloso, transfusión según necesidad, vasopresina/octreótida y endoscopia con ligadura",
          "Transfundir sin límites hasta hemoglobina de 15",
          "Dar alcohol para calmar el dolor",
          "Esperar 24 horas antes de endoscopia",
        ],
        answer: 0,
        why: "Se estabiliza con hemoderivados (sin sobrecargar, por la hipertensión portal), vasoconstrictores que reducen el flujo esplácnico y endoscopia para ligadura precoz. Transfundir en exceso sube la presión portal y re-sangra; esperar es peligroso.",
      },
    ],
    closure:
      "Hemorragia por varices esofágicas secundaria a cirrosis e hipertensión portal, con coagulopatía y trombocitopenia. El manejo combina estabilización, fármacos vasoactivos, ligadura endoscópica y profilaxis antibiótica; la prevención de nuevos sangrados incluye betabloqueadores y ligaduras programadas.",
    takeaway:
      "Cirrosis + hematemesis = varices por hipertensión portal: estabilizar, vasoconstrictores y ligadura endoscópica.",
    source: "Guyton 12e, cap. 71 · Ross 8e, cap. 16",
  },
  {
    id: "caso2-urinario",
    systemId: "urinario",
    title: "Orina color coca-cola",
    vignette:
      "Niño de 8 años que 2 semanas después de una faringitis presenta edema palpebral matinal, orina oscura y escasa, e hipertensión.",
    vitals: "PA 128/84 mmHg · FC 88 lpm · FR 20 rpm · T 36.8 °C",
    findings: [
      "Edema periorbitario y en piernas",
      "Orina marrón-rojiza, con cilindros hemáticos",
      "Creatinina levemente alta; complemento C3 bajo",
      "ASO elevada; proteinuria moderada",
    ],
    steps: [
      {
        q: "¿Qué cuadro clínico es?",
        options: [
          "Síndrome nefrítico por glomerulonefritis postestreptocócica",
          "Síndrome nefrótico puro",
          "Infección urinaria baja",
          "Cólico renal",
        ],
        answer: 0,
        why: "Hematuria con cilindros, hipertensión, oliguria y edema son el síndrome nefrítico, aquí postinfeccioso por estreptococo (ASO alta, C3 bajo). El nefrótico tiene proteinuria masiva e hipoalbuminemia sin hematuria predominante.",
      },
      {
        q: "¿Por qué baja el complemento C3?",
        options: [
          "Por consumo en los depósitos de inmunocomplejos en el glomérulo",
          "Por déficit congénito de todos los factores",
          "Porque el hígado no lo produce nunca",
          "Por hemólisis",
        ],
        answer: 0,
        why: "Los inmunocomplejos (antígeno estreptocócico + anticuerpos) activan la vía alterna en el glomérulo y consumen C3; suele normalizarse en semanas. No es un déficit congénito ni depende de hemólisis.",
      },
      {
        q: "¿Qué manejo inicial esperas?",
        options: [
          "Control de presión, restricción de sal y líquidos, diurético y vigilancia; antibiótico a la infección residual",
          "Corticoides en todos los casos desde el inicio",
          "Diálisis inmediata obligatoria",
          "Nefrectomía",
        ],
        answer: 0,
        why: "La mayoría de los casos pediátricos se resuelve solo con soporte (control de volumen y presión); el antibiótico aclara la infección. La diálisis es solo para complicaciones graves y la nefrectomía no procede.",
      },
    ],
    closure:
      "Glomerulonefritis aguda postestreptocócica con síndrome nefrítico. Cursa con hematuria, hipertensión, oliguria y edema, con C3 bajo y ASO alta; la mayoría de los niños se recupera por completo con manejo de soporte. Se vigilan complicaciones como encefalopatía o edema pulmonar por sobrecarga.",
    takeaway:
      "Síndrome nefrítico = hematuria + hipertensión + oliguria + edema, clásicamente tras faringite estreptocócica (C3 bajo).",
    source: "Guyton 12e, cap. 26 · Ross 8e, cap. 20",
  },
  {
    id: "caso2-nervioso",
    systemId: "nervioso",
    title: "Debilidad que sube desde las piernas",
    vignette:
      "Hombre de 30 años con debilidad progresiva de ambas piernas de 3 días de evolución que ahora le cuesta levantarse y subir escaleras; tuvo diarrea dos semanas antes. Reflejos abolidos y sensación de hormigueo en pies.",
    vitals: "PA 138/86 mmHg · FC 88 lpm · FR 18 rpm · T 36.6 °C",
    findings: [
      "Debilidad simétrica ascendente con arreflexia",
      "Líquido cefalorraquídeo: proteínas altas sin células (disociación albúmino-citológica)",
      "Sin fiebre ni rigidez de nuca",
      "Espirometría: capacidad vital limítrofe",
    ],
    steps: [
      {
        q: "¿Qué proceso explica el cuadro?",
        options: [
          "Desmielinización aguda autoinmune de nervios periféricos y raíces (Guillain-Barré)",
          "Infarto cerebral izquierdo",
          "Meningitis bacteriana",
          "Miopatía por ejercicio",
        ],
        answer: 0,
        why: "La debilidad simétrica ascendente con arreflexia y disociación albúmino-citológica es el síndrome de Guillain-Barré (polirradiculoneuropatía desmielinizante). El infarto daría déficit asimétrico central, la meningitis fiebre y pleocitosis, y la miopatía no quita reflejos.",
      },
      {
        q: "¿Por qué hay que vigilar la capacidad vital?",
        options: [
          "Porque la afectación del diafragma y músculos respiratorios puede requerir ventilación",
          "Porque la vital espiratoria predice el apetito",
          "Porque el corazón se paraliza primero",
          "No hace falta vigilarla",
        ],
        answer: 0,
        why: "La parálisis puede ascender a los músculos respiratorios: la caída de la capacidad vital es un criterio de ingreso a UC y ventilación. No es un marcador de apetito ni de la función cardiaca primaria.",
      },
      {
        q: "¿Qué tratamiento es específico?",
        options: [
          "Inmunoglobulina intravenosa o plasmaféresis, con soporte y rehabilitación",
          "Antibiótico empírico siempre",
          "Corticoide en dosis altas como único tratamiento",
          "Cirugía de columna urgente",
        ],
        answer: 0,
        why: "La inmunoglobulina IV o la plasmaféresis acortan la enfermedad; el soporte respiratorio y la rehabilitación son clave. Los corticoides no han demostrado beneficio solo, no hay infección activa que justifique antibiótico siempre y no hay lesión quirúrgica de columna.",
      },
    ],
    closure:
      "Síndrome de Guillain-Barré posinfeccioso, con riesgo de insuficiencia respiratoria. La mayoría se recupera en semanas o meses tras inmunoglobulina o plasmaféresis, pero un tercio queda con déficit residual. La vigilancia respiratoria precoz salva vidas.",
    takeaway:
      "Debilidad ascendente simétrica + arreflexia + LCR con proteínas alta y sin células = Guillain-Barré: vigilar la respiración.",
    source: "Guyton 12e, cap. 46 y 60 · Ross 8e, cap. 12",
  },
  {
    id: "caso2-endocrino",
    systemId: "endocrino",
    title: "Crisis de presión y sudoración",
    vignette:
      "Mujer de 41 años con episodios paroxísticos de cefalea intensa, sudoración y palpitaciones de 5–20 minutos, varias veces al día. Entre episodios está casi asintomática.",
    vitals: "Durante el episodio: PA 210/120 mmHg · FC 132 lpm · T 37.2 °C",
    findings: [
      "Hipertensión paroxística con palidez y temblor",
      "Glucosa elevada durante el episodio",
      "Metanefrinas plasmáticas muy elevadas",
      "TC suprarrenal: masa en la médula derecha",
    ],
    steps: [
      {
        q: "¿Qué hormona genera el paroxismo?",
        options: [
          "Catecolaminas (adrenalina y noradrenalina) de un feocromocitoma",
          "Cortisol por adenoma",
          "Aldosterona por hiperplasia",
          "Insulina excesiva",
        ],
        answer: 0,
        why: "Los episodios de hipertensión paroxística, sudoración y taquicardia con metanefrinas altas y masa medular suprarrenal corresponden a feocromocitoma (catecolaminas). El cortisol da Cushing, la aldosterona hiperaldosteronismo y la insulina hipoglucemia.",
      },
      {
        q: "¿Por qué la glucosa sube en el episodio?",
        options: [
          "Porque las catecolaminas estimulan glucogenólisis y frenan la insulina",
          "Porque hay déficit de cortisol",
          "Porque la aldosterona convierte grasa en glucosa",
          "Porque la tiroides produce insulina",
        ],
        answer: 0,
        why: "La adrenalina y la noradrenalina promueven glucogenólisis y gluconeogénesis e inhiben la secreción de insulina (efecto alfa/beta), elevando la glucosa. El cortisol no está deficiente, y aldosterona/tiroides no explican la hiperglucemia del paroxismo.",
      },
      {
        q: "¿Qué consideración es crítica antes de operar?",
        options: [
          "Bloqueo alfa primero (fenoxibenzamina) y luego beta para evitar crisis hipertensiva",
          "Operar de inmediato sin bloqueo",
          "Bloquear primero beta y luego alfa",
          "No operar nunca",
        ],
        answer: 0,
        why: "Hay que bloquear los receptores alfa antes que los beta: si se bloquea beta primero queda la vasoconstricción alfa sin contrapeso y puede desatarse una crisis hipertensiva grave. La cirugía es el tratamiento definitivo tras preparación.",
      },
    ],
    closure:
      "Feocromocitoma: tumor de células cromafines medulares que secreta catecolaminas de forma paroxística. Se confirma con metanefrinas y se localiza por imagen; la resección quirúrgica, con bloqueo alfa previo, es curativa. La regla de diez recuerda que un 10 % es bilateral, maligno o extraadrenal.",
    takeaway:
      "Paroxismos de presión + sudoración + taquicardia + metanefrinas altas = feocromocitoma; bloquear alfa antes que beta.",
    source: "Guyton 12e, cap. 79 · Ross 8e, cap. 21",
  },
  {
    id: "caso2-reproductor",
    systemId: "reproductor",
    title: "Reglas que no llegan",
    vignette:
      "Mujer de 24 años con menstruaciones irregulares (a veces 3 meses sin regla), acné, aumento de vello facial y dificultad para embarazarse. Peso con tendencia al aumento.",
    vitals: "PA 122/78 mmHg · FC 76 lpm · IMC 29",
    findings: [
      "Ovarios policísticos en ecografía",
      "Testosterona total levemente alta; LH/FSH elevada",
      "Glucosa en ayuno 102 mg/dL; insulina alta",
      "β-hCG negativa",
    ],
    steps: [
      {
        q: "¿Qué cuadro integra estos hallazgos?",
        options: [
          "Síndrome de ovario poliquístico (SOP)",
          "Embarazo ectópico",
          "Menopausia precoz",
          "Hiperplasia suprarrenal congénita clásica",
        ],
        answer: 0,
        why: "El SOP se define por Rotterdam con 2 de 3: oligo/anovulación, hiperandrogenismo (clínico o bioquímico) y ovarios poliquísticos. La β-hCG negativa descarta embarazo; la menopausia precoz tendría FSH muy alta, y la hiperplasia congénita da virilización desde la infancia con 17-OH-progesterona elevada.",
      },
      {
        q: "¿Por qué el peso empeora los síntomas?",
        options: [
          "Porque la resistencia a la insulina aumenta la insulina y estimula más andrógenos ováricos",
          "Porque el tejido adiposo produce óvulos",
          "Porque la grasa bloquea las trompas",
          "Porque adelgazar impide ovular",
        ],
        answer: 0,
        why: "La resistencia a la insulina eleva la insulina, que estimula la producción ovárica de andrógenos y altera el ciclo; bajar peso mejora la ovulación. El tejido adiposo no produce óvulos ni obstruye trompas, y adelgazar favorece, no impide, ovular.",
      },
      {
        q: "¿Qué medida inicial es razonable?",
        options: [
          "Estilo de vida (peso, ejercicio), control metabólico y manejo según objetivo (anticoncepción o inducción de ovulación)",
          "Siempre histerectomía",
          "Testosterona exógena",
          "Antibióticos de repetición",
        ],
        answer: 0,
        why: "El tratamiento por objetivo: pérdida de peso y metformina si hay resistencia, anticoncepción hormonal si no busca embarazo o inducción con letrozol/clomifeno si lo busca. La histerectomía y la testosterona son contraproducentes, y no es una infección.",
      },
    ],
    closure:
      "Síndrome de ovario poliquístico, con hiperandrogenismo, anovulación y resistencia a la insulina. El manejo es individualizado: estilo de vida, control metabólico y tratamiento según deseo de fertilidad. El riesgo de diabetes y de hiperplasia endometrial a largo plazo justifica seguimiento.",
    takeaway:
      "SOP = oligo/anovulación + hiperandrogenismo + ovarios poliquísticos; el peso y la insulina agravan el círculo.",
    source: "Guyton 12e, cap. 81 · Moore 9e, cap. 3",
  },
  {
    id: "caso2-sentidos",
    systemId: "sentidos",
    title: "Moscas y cortina",
    vignette:
      "Hombre de 60 años, miope alto, que presenta súbitamente «moscas volantes» abundantes, destellos de luz y una cortina gris que le cubre la visión periférica del ojo derecho.",
    vitals: "PA 130/80 mmHg · FC 70 lpm · T 36.7 °C",
    findings: [
      "Agudeza visual central disminuida en el ojo derecho",
      "Fondo de ojo: retina elevada y desprendida en la periferia temporal",
      "Reflejo pupilar conservado",
      "Sin dolor ocular",
    ],
    steps: [
      {
        q: "¿Qué ocurre para que vea una «cortina»?",
        options: [
          "Se desprende la retina neurosensorial del epitelio pigmentario",
          "Se opaca el cristalino",
          "Se inflama la conjuntiva",
          "Se obstruye el conducto lagrimal",
        ],
        answer: 0,
        why: "El desprendimiento separa los fotorreceptores del epitelio pigmentario que los nutre: pierden estímulo y aparece una sombra o cortina en el campo afectado. Catarata, conjuntivitis y obstrucción lagrimal dan otros síntomas (visión nublada, ojo rojo, lagrimeo).",
      },
      {
        q: "¿Por qué los miopes altos tienen más riesgo?",
        options: [
          "Porque el globo largo estira la retina y predisponen a roturas y desprendimiento",
          "Porque tienen menos conos",
          "Porque su cristalino es de cristal",
          "Porque no producen humor vítreo",
        ],
        answer: 0,
        why: "La miopía alta alarga el globo y adelgaza la retina periférica, que puede romperse con el desprendimiento del vítreo. No es por falta de conos ni de humor vítreo.",
      },
      {
        q: "¿Qué conducta es la adecuada?",
        options: [
          "Evaluación oftalmológica urgente (reparación quirúrgica/láser) y reposo ocular según indicación",
          "Gotas lubricantes y esperar una semana",
          "Antibióticos oculares",
          "Oclusión del ojo sano durante un mes",
        ],
        answer: 0,
        why: "Es una urgencia oftalmológica: reparar pronto preserva la mácula y la visión. Lubricar y esperar permite que el desprendimiento progrese a la mácula. No es infección ni requiere oclusión prolongada.",
      },
    ],
    closure:
      "Desprendimiento de retina regmatógeno (por rotura) en un miope alto. Síntomas de alarma: fotopsias, miodesopsias súbitas y defecto campimétrico en cortina. El tratamiento urgente, quirúrgico o con láser/crioterapia según el caso, busca reaplicar la retina al epitelio pigmentario antes de que se desprenda la mácula.",
    takeaway:
      "Destellos + moscas + cortina = desprendimiento de retina: urgencia oftalmológica, no esperar.",
    source: "Guyton 12e, cap. 50 · Moore 9e, cap. 7",
  },
];
