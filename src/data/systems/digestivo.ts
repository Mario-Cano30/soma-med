import type { SystemModule } from "../../types";
import { withExtra } from "./merge.ts";
import { digestivoExtra } from "./digestivo.extra.ts";

export const digestivo: SystemModule = withExtra({
  id: "digestivo",
  name: "Sistema digestivo",
  short: "De la boca al intestino",
  emoji: "🍽️",
  tagline:
    "Un tubo de varios metros que convierte la comida en moléculas absorbibles.",
  anatomia: [
    {
      term: "Cavidad bucal, lengua y glándulas salivales",
      essential:
        "La cavidad bucal se divide en vestíbulo (entre labios y dientes) y cavidad propia. La lengua tiene papilas gustativas y músculos intrínsecos y extrínsecos inervados por el hipogloso (XII).",
      detail:
        "La parótida es serosa y desemboca por el conducto de Stenon frente al segundo molar superior; la submandibular es mixta y usa el conducto de Wharton; la sublingual es mucosa. La saliva aporta amilasa, moco y lisozima.",
      source: "Moore 9e, cap. 8 (p. 1340)",
    },
    {
      term: "Esófago y estómago",
      essential:
        "El esófago desciende con tres estrechamientos (cricofaríngeo, aórtico-bronquial y diafragmático) y atraviesa el hiato esofágico hasta el cardias. El estómago presenta cardias, fundo, cuerpo, antro y píloro, con curvaturas mayor y menor.",
      detail:
        "Los estrechamientos esofágicos son los sitios donde se impactan cuerpos extraños y donde se originan lesiones por cáusticos. La unión gastroesofágica se protege del reflujo por el esfínter esofágico inferior y el pilar derecho del diafragma.",
      source: "Moore 9e, cap. 5 (p. 707)",
    },
    {
      term: "Hígado, vías biliares y peritoneo",
      essential:
        "El hígado ocupa el hipocondrio derecho y se divide anatómicamente en lóbulos derecho e izquierdo por el ligamento falciforme. La vesícula biliar se aloja en la fosa de la cara visceral y drena por el cístico al colédoco.",
      detail:
        "El peritoneo visceral envuelve las vísceras y el parietal tapiza la pared; entre ambos se forman el epiplón mayor, los mesos y la transcavidad de los epiplones. El foramen epiploico comunica la transcavidad con la cavidad peritoneal mayor.",
      source: "Moore 9e, cap. 5 (p. 707)",
    },
  ],
  histologia: [
    {
      term: "Pared del tubo digestivo",
      essential:
        "De la mucosa a la serosa se distinguen cuatro capas: mucosa, submucosa, muscular externa y serosa o adventicia. La mucosa varía según el segmento y es la que define su función.",
      detail:
        "En la submucosa está el plexo de Meissner y entre las capas musculares el plexo mientérico de Auerbach; ambos forman el sistema nervioso entérico. La muscular externa suele organizarse en una capa circular interna y otra longitudinal externa.",
      source: "Ross 8e, cap. 17 (p. 625)",
    },
    {
      term: "Glándulas gástricas",
      essential:
        "Las glándulas fúndicas contienen células parietales, principales, mucosas del cuello y enteroendocrinas. Las parietales secretan ácido clorhídrico y factor intrínseco; las principales, pepsinógeno.",
      detail:
        "El HCl activa al pepsinógeno en pepsina y mantiene un pH luminal cercano a 1–2. El factor intrínseco es indispensable para absorber vitamina B12 en el íleon terminal; su pérdida causa anemia perniciosa.",
      source: "Ross 8e, cap. 17 (p. 625)",
    },
    {
      term: "Intestino delgado: vellosidades y criptas",
      essential:
        "La mucosa del intestino delgado forma vellosidades que amplían la superficie y criptas de Lieberkühn donde se renueva el epitelio. Los enterocitos con microvellosidades absorben y las células caliciformes secretan moco.",
      detail:
        "Las células de Paneth, en la base de la cripta, secretan lisozima y defensinas; las células M captan antígenos para el tejido linfoide. Las vellosidades son más altas en el yeyuno y desaparecen en el colon.",
      source: "Ross 8e, cap. 17 (p. 625)",
    },
  ],
  fisiologia: [
    {
      term: "Secreción gástrica y pancreática",
      essential:
        "Las células parietales secretan HCl mediante una bomba H+/K+ ATPasa estimulada por gastrina, histamina y acetilcolina. El páncreas exocrino libera enzimas digestivas y una solución rica en bicarbonato.",
      detail:
        "El tripsinógeno se activa por la enterocinasa del borde en cepillo duodenal, y la tripsina activa a las demás proenzimas. El bicarbonato pancreático neutraliza el quimo ácido y protege la mucosa duodenal.",
      source: "Guyton 12e, unidad XII (cap. 64)",
    },
    {
      term: "Digestión y absorción de nutrientes",
      essential:
        "Los carbohidratos se hidrolizan hasta monosacáridos y se absorben por transportadores como SGLT1; las proteínas rinden aminoácidos y dipéptidos. Las grasas se emulsionan con sales biliares, forman micelas y se absorben en el yeyuno.",
      detail:
        "En el enterocito los lípidos se reesterifican y se empaquetan en quilomicrones que salen por los vasos linfáticos. El colon absorbe agua y electrolitos y alberga la microbiota que fermenta fibra.",
      source: "Guyton 12e, unidad XII (cap. 65)",
    },
    {
      term: "Hormonas y motilidad gastrointestinal",
      essential:
        "La gastrina (células G del antro) estimula la secreción ácida; la secretina (células S del duodeno) estimula el bicarbonato pancreático; la colecistoquinina (células I) contrae la vesícula y estimula las enzimas pancreáticas.",
      detail:
        "La motilidad sigue el ritmo del sistema nervioso entérico, modulado por el vago y por hormonas. El esfínter esofágico inferior evita el reflujo y el píloro regula el vaciamiento gástrico hacia el duodeno.",
      source: "Guyton 12e, unidad XII",
    },
  ],
  clinical: [
    "El reflujo gastroesofágico se debe a incompetencia del esfínter esofágico inferior; el esófago distal es la zona más expuesta a la esofagitis.",
    "La úlcera duodenal se asocia a Helicobacter pylori y responde al tratamiento con inhibidores de la bomba de protones; la úlcera gástrica obliga a descartar malignidad.",
    "La ictericia obstructiva cursa con hiperbilirrubinemia conjugada, heces claras y orina oscura por el paso de bilirrubina a la sangre.",
    "La apendicitis empieza con dolor periumbilical que migra a la fosa ilíaca derecha cuando la inflamación irrita el peritoneo parietal.",
  ],
  questions: [
    {
      id: "dig-q1",
      subject: "anatomia",
      q: "¿Qué estructuras desembocan juntas en la papila duodenal mayor?",
      options: [
        "Solo el conducto cístico",
        "El colédoco y el conducto pancreático principal",
        "Los conductos hepáticos derecho e izquierdo",
        "El conducto torácico",
      ],
      answer: 1,
      explanation:
        "El colédoco y el conducto pancreático principal (de Wirsung) se unen en la ampolla hepatopancreática y desembocan en la papila duodenal mayor. El cístico conecta la vesícula con el colédoco y los hepáticos forman el colédoco.",
      source: "Moore 9e, cap. 5 (p. 707)",
    },
    {
      id: "dig-q2",
      subject: "histologia",
      q: "¿Qué células del estómago secretan HCl y factor intrínseco?",
      options: [
        "Células principales",
        "Células mucosas superficiales",
        "Células parietales",
        "Células G",
      ],
      answer: 2,
      explanation:
        "Las células parietales tienen una bomba H+/K+ ATPasa que acidifica el lumen y además producen factor intrínseco. Las principales secretan pepsinógeno y las G liberan gastrina.",
      source: "Ross 8e, cap. 17 (p. 625)",
    },
    {
      id: "dig-q3",
      subject: "fisiologia",
      q: "La secretina estimula principalmente:",
      options: [
        "La secreción de HCl gástrico",
        "La secreción pancreática rica en bicarbonato",
        "La contracción de la vesícula biliar",
        "El vaciamiento gástrico",
      ],
      answer: 1,
      explanation:
        "La secretina se libera ante el quimo ácido y hace que el páncreas secrete bicarbonato para neutralizarlo. La colecistoquinina contrae la vesícula y la gastrina aumenta el HCl.",
      source: "Guyton 12e, cap. 64",
    },
    {
      id: "dig-q4",
      subject: "anatomia",
      q: "El ligamento falciforme divide anatómicamente al hígado en:",
      options: [
        "Lóbulos derecho e izquierdo",
        "Lóbulos caudado y cuadrado",
        "Segmentos anteriores y posteriores",
        "Cara diafragmática y cara visceral",
      ],
      answer: 0,
      explanation:
        "El ligamento falciforme y la fisura del ligamento redondo marcan la división anatómica en lóbulo derecho e izquierdo. La división funcional por la vena porta sigue la línea de Cantlie y deja el lóbulo izquierdo con los segmentos II a IV.",
      source: "Moore 9e, cap. 5 (p. 707)",
    },
    {
      id: "dig-q5",
      subject: "histologia",
      q: "Las vellosidades intestinales están revestidas sobre todo por:",
      options: [
        "Células caliciformes",
        "Enterocitos con microvellosidades y células caliciformes",
        "Células de Paneth en el vértice",
        "Epitelio escamoso estratificado",
      ],
      answer: 1,
      explanation:
        "Los enterocitos absorben y sus microvellosidades forman el ribete en cepillo; las caliciformes secretan moco. Las células de Paneth se ubican en la base de las criptas, no en la punta de la vellosidad.",
      source: "Ross 8e, cap. 17 (p. 625)",
    },
    {
      id: "dig-q6",
      subject: "fisiologia",
      q: "¿Qué hormona estimula la contracción de la vesícula biliar?",
      options: ["Gastrina", "Secretina", "Colecistoquinina", "Motilina"],
      answer: 2,
      explanation:
        "La colecistoquinina, liberada por células I del duodeno ante las grasas, contrae la vesícula y relaja el esfínter de Oddi. La secretina se ocupa del bicarbonato y la gastrina del ácido gástrico.",
      source: "Guyton 12e, cap. 64",
    },
  ],
  flashcards: [
    {
      id: "dig-f1",
      subject: "anatomia",
      front: "¿Cuáles son las tres porciones del intestino delgado en orden?",
      back: "Duodeno, yeyuno e íleon.",
      source: "Moore 9e, cap. 5 (p. 707)",
    },
    {
      id: "dig-f2",
      subject: "anatomia",
      front: "¿Qué separa el vestíbulo bucal de la cavidad bucal propia?",
      back: "Las arcadas dentarias con sus encías.",
      source: "Moore 9e, cap. 8 (p. 1340)",
    },
    {
      id: "dig-f3",
      subject: "histologia",
      front: "¿Qué células intestinales producen lisozima y defensinas?",
      back: "Las células de Paneth, situadas en la base de las criptas.",
      source: "Ross 8e, cap. 17 (p. 625)",
    },
    {
      id: "dig-f4",
      subject: "histologia",
      front: "¿Qué cuatro capas forman la pared del tubo digestivo?",
      back: "Mucosa, submucosa, muscular externa y serosa o adventicia.",
      source: "Ross 8e, cap. 17 (p. 625)",
    },
    {
      id: "dig-f5",
      subject: "fisiologia",
      front: "¿Qué enzima activa al tripsinógeno en el duodeno?",
      back: "La enterocinasa de la mucosa intestinal; la tripsina resultante activa a las demás proenzimas pancreáticas.",
      source: "Guyton 12e, cap. 65",
    },
    {
      id: "dig-f6",
      subject: "fisiologia",
      front: "¿Qué función tienen las sales biliares?",
      back: "Emulsionan las grasas y forman micelas para facilitar su digestión y absorción.",
      source: "Guyton 12e, cap. 65",
    },
  ],
}, digestivoExtra);
