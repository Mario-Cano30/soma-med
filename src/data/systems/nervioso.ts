import type { SystemModule } from "../../types";
import { withExtra } from "./merge.ts";
import { nerviosoExtra } from "./nervioso.extra.ts";

export const nervioso: SystemModule = withExtra({
  id: "nervioso",
  name: "Sistema nervioso",
  short: "Cerebro, médula y nervios",
  emoji: "🧠",
  tagline: "El circuito que te permite pensar, sentir y moverte.",
  anatomia: [
    {
      term: "Encéfalo: corteza, cerebelo y tronco",
      essential:
        "El encéfalo se divide en cerebro (corteza y núcleos), cerebelo y tronco del encéfalo; la corteza cerebral organiza la percepción, el movimiento voluntario y el lenguaje.",
      detail:
        "La corteza es de seis capas y se divide en lóbulos frontal, parietal, temporal y occipital; el cerebelo coordina el movimiento y el equilibrio, y el tronco (mesencéfalo, protuberancia y bulbo) controla funciones vitales como la respiración.",
      source: "Moore 9e, cap. 8 (p. 1340)",
    },
    {
      term: "Meninges y espacios meníngeos",
      essential:
        "Tres membranas cubren el sistema nervioso central: duramadre, aracnoides y piamadre.",
      detail:
        "Entre aracnoides y piamadre queda el espacio subaracnoideo, lleno de líquido cefalorraquídeo (LCR); la duramadre forma los senos venosos y la hoz del cerebro.",
      source: "Moore 9e, cap. 8 (p. 1340)",
    },
    {
      term: "Médula espinal y plexo braquial",
      essential:
        "La médula espinal da 31 pares de nervios espinales y organiza los reflejos; de sus raíces C5 a T1 nace el plexo braquial.",
      detail:
        "El asta anterior es motora y la posterior sensitiva; el arco reflejo (receptor, vía aferente, centro, vía eferente y efector) explica el reflejo rotuliano, integrado en L2–L4.",
      source: "Moore 9e, cap. 3 (p. 305)",
    },
  ],
  histologia: [
    {
      term: "Neurona y neuroglía",
      essential:
        "La neurona es la unidad funcional del tejido nervioso: soma, dendritas y axón; las células gliales la sostienen, la aíslan y la alimentan.",
      detail:
        "Los astrocitos forman la barrera hematoencefálica y regulan el potasio; los oligodendrocitos mielinizan el SNC, las células de Schwann el SNP, la microglía fagocita y el epéndimo tapiza los ventrículos.",
      source: "Ross 8e, cap. 12 (p. 397)",
    },
    {
      term: "Sinapsis química",
      essential:
        "En la sinapsis química el impulso se transmite por liberación de neurotransmisor desde vesículas del terminal presináptico hacia la hendidura sináptica.",
      detail:
        "La hendidura mide unos 20–30 nm; el calcio entra al terminal, las vesículas se fusionan con la membrana y el neurotransmisor se une a receptores del elemento postsináptico.",
      source: "Ross 8e, cap. 12 (p. 397)",
    },
    {
      term: "Nervio periférico",
      essential:
        "Un nervio periférico es un haz de axones con sus envolturas: endoneuro, perineuro y epineuro.",
      detail:
        "El endoneuro rodea cada fibra, el perineuro agrupa fascículos y forma la barrera hemato-nerviosa, y el epineuro envuelve todo el nervio; la mielina acelera la conducción de forma saltatoria.",
      source: "Ross 8e, cap. 12 (p. 397)",
    },
  ],
  fisiologia: [
    {
      term: "Potencial de membrana y de acción",
      essential:
        "La neurona en reposo mantiene un potencial cercano a −70 mV, sostenido por la bomba Na+/K+ y la permeabilidad al potasio.",
      detail:
        "Al llegar al umbral se abren canales de Na+ dependientes de voltaje: entra sodio y la membrana se despolariza; después sale potasio y se repolariza. En axones mielinizados la conducción es saltatoria.",
      source: "Guyton 12e, unidad II",
    },
    {
      term: "Neurotransmisores",
      essential:
        "El glutamato es el principal neurotransmisor excitador del SNC y el GABA el principal inhibidor; la acetilcolina actúa en la placa motora y en el sistema autónomo.",
      detail:
        "Cada neurotransmisor se elimina por recaptación o degradación enzimática; la acetilcolinesterasa destruye la acetilcolina. Dopamina, noradrenalina y serotonina modulan circuitos amplios.",
      source: "Guyton 12e, unidad IX",
    },
    {
      term: "Sistema nervioso autónomo",
      essential:
        "El simpático (toracolumbar, T1–L2) prepara al cuerpo para la acción y el parasimpático (craneosacro: III, VII, IX, X y S2–S4) favorece el reposo y la digestión.",
      detail:
        "Todas las neuronas preganglionares liberan acetilcolina; las postganglionares simpáticas liberan noradrenalina, salvo las de glándulas sudoríparas, que usan acetilcolina.",
      source: "Guyton 12e, unidades IX–XI",
    },
  ],
  clinical: [
    "Meningitis bacteriana: fiebre, cefalea intensa y rigidez de nuca; los signos de Kernig y Brudzinski apoyan el diagnóstico y la punción lumbar identifica al agente.",
    "Esclerosis múltiple: desmielinización del SNC por autoinmunidad contra la mielina; cursa con neuritis óptica, diplopía y déficits sensitivos que fluctúan en el tiempo.",
    "Síndrome del túnel carpiano: compresión del nervio mediano bajo el retináculo flexor; produce parestesias nocturnas en pulgar, índice y dedo medio.",
    "Accidente cerebrovascular: la oclusión de la arteria cerebral media es la más frecuente y causa hemiplejía contralateral; si afecta el hemisferio dominante aparece afasia.",
  ],
  questions: [
    {
      id: "ner-q1",
      subject: "anatomia",
      q: "¿Qué par craneal inerva los músculos de la masticación?",
      options: [
        "VII facial",
        "V trigémino",
        "IX glosofaríngeo",
        "XII hipogloso",
      ],
      answer: 1,
      explanation:
        "La raíz motora del trigémino (V3) inerva masetero, temporal y pterigoideos. El facial mueve los músculos de la expresión facial y el hipogloso la lengua.",
      source: "Moore 9e, cap. 10 (p. 1688)",
    },
    {
      id: "ner-q2",
      subject: "anatomia",
      q: "¿Qué raíces forman el plexo braquial?",
      options: ["C1–C4", "T1–L2", "C5–T1", "L1–S4"],
      answer: 2,
      explanation:
        "El plexo braquial nace de C5 a T1 y se ordena en raíces, troncos, divisiones, fascículos y ramos. C1–C4 forman el plexo cervical.",
      source: "Moore 9e, cap. 3 (p. 305)",
    },
    {
      id: "ner-q3",
      subject: "histologia",
      q: "¿Qué célula glial mieliniza los axones del sistema nervioso central?",
      options: [
        "Oligodendrocito",
        "Célula de Schwann",
        "Astrocito",
        "Célula ependimaria",
      ],
      answer: 0,
      explanation:
        "Un oligodendrocito mieliniza varios axones del SNC; la célula de Schwann hace lo propio en el SNP, pero solo con un axón.",
      source: "Ross 8e, cap. 12 (p. 397)",
    },
    {
      id: "ner-q4",
      subject: "histologia",
      q: "¿Qué estructura produce el líquido cefalorraquídeo?",
      options: [
        "Los astrocitos fibrosos",
        "Las células de Schwann",
        "La microglía",
        "El epitelio ependimario de los plexos coroideos",
      ],
      answer: 3,
      explanation:
        "Los plexos coroideos son repliegues de epéndimo con capilares fenestrados que secretan el LCR. La microglía fagocita y los astrocitos regulan el ambiente iónico.",
      source: "Ross 8e, cap. 12 (p. 397)",
    },
    {
      id: "ner-q5",
      subject: "fisiologia",
      q: "En el potencial de acción, ¿qué ocurre durante la despolarización?",
      options: [
        "Salida de K+ por canales de fuga",
        "Entrada de Na+ por canales dependientes de voltaje",
        "Entrada de Cl− por receptores GABA-A",
        "Salida de Ca2+ hacia el terminal presináptico",
      ],
      answer: 1,
      explanation:
        "El estímulo abre canales de Na+ dependientes de voltaje y el sodio entra a favor de su gradiente. La salida de K+ domina la repolarización, no la despolarización.",
      source: "Guyton 12e, unidad II",
    },
    {
      id: "ner-q6",
      subject: "clinica",
      q: "¿Qué nervio se comprime con mayor frecuencia en el túnel carpiano?",
      options: [
        "Nervio cubital",
        "Nervio radial",
        "Nervio mediano",
        "Nervio musculocutáneo",
      ],
      answer: 2,
      explanation:
        "El mediano pasa bajo el retináculo flexor junto con los tendones flexores y su compresión da parestesias en el territorio tenar y los tres primeros dedos. El cubital se comprime sobre todo en el codo.",
      source: "Moore 9e, cap. 3 (p. 305)",
    },
  ],
  flashcards: [
    {
      id: "ner-f1",
      subject: "anatomia",
      front: "¿Cuáles son los nervios craneales puramente sensitivos?",
      back: "I olfatorio, II óptico y VIII vestibulococlear.",
      source: "Moore 9e, cap. 10 (p. 1688)",
    },
    {
      id: "ner-f2",
      subject: "anatomia",
      front: "Niveles del plexo braquial, de proximal a distal",
      back: "Raíces, troncos, divisiones, fascículos y ramos terminales.",
      source: "Moore 9e, cap. 3 (p. 305)",
    },
    {
      id: "ner-f3",
      subject: "histologia",
      front: "¿Qué célula glial forma la barrera hematoencefálica?",
      back: "El astrocito, con pies perivasculares que inducen uniones estrechas en el endotelio.",
      source: "Ross 8e, cap. 12 (p. 397)",
    },
    {
      id: "ner-f4",
      subject: "histologia",
      front: "Diferencia entre oligodendrocito y célula de Schwann",
      back: "El oligodendrocito mieliniza varios axones del SNC; la célula de Schwann mieliniza un solo axón del SNP.",
      source: "Ross 8e, cap. 12 (p. 397)",
    },
    {
      id: "ner-f5",
      subject: "fisiologia",
      front: "Potencial de membrana en reposo de una neurona",
      back: "Cercano a −70 mV, mantenido por la bomba Na+/K+ (3 Na+ fuera, 2 K+ dentro) y la fuga de K+.",
      source: "Guyton 12e, unidad II",
    },
    {
      id: "ner-f6",
      subject: "fisiologia",
      front:
        "¿Qué neurotransmisor usan todas las neuronas preganglionares autónomas?",
      back: "Acetilcolina, que actúa sobre receptores nicotínicos.",
      source: "Guyton 12e, unidades IX–XI",
    },
  ],
}, nerviosoExtra);
