import type { CSSProperties, ComponentType, ReactNode } from "react";
import { accentOf } from "../../data";

/* Diagramas anatómicos por sistema (inline, sin assets).
   Estilo: línea editorial con currentColor y var(--dg) (acento del sistema).
   El contenedor hereda `color` del tema y fija --dg por sistema. */

function Lbl({
  x,
  y,
  anchor = "middle",
  strong = false,
  children,
}: {
  x: number;
  y: number;
  anchor?: "start" | "middle" | "end";
  strong?: boolean;
  children: ReactNode;
}) {
  return (
    <text
      x={x}
      y={y}
      textAnchor={anchor}
      fontSize={12}
      fontWeight={strong ? 700 : 600}
      fill="currentColor"
      stroke="none"
      fillOpacity={strong ? 0.95 : 0.72}
    >
      {children}
    </text>
  );
}

function Guide({
  x1,
  y1,
  x2,
  y2,
}: {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
}) {
  return (
    <line
      x1={x1}
      y1={y1}
      x2={x2}
      y2={y2}
      stroke="currentColor"
      strokeOpacity={0.35}
      strokeDasharray="3 3"
      strokeWidth={1.2}
    />
  );
}

function Svg({
  id,
  title,
  desc,
  children,
}: {
  id: string;
  title: string;
  desc: string;
  children: ReactNode;
}) {
  return (
    <svg
      viewBox="0 0 640 360"
      width="100%"
      height="auto"
      role="img"
      aria-labelledby={`${id}-t ${id}-d`}
      style={{ display: "block" }}
    >
      <title id={`${id}-t`}>{title}</title>
      <desc id={`${id}-d`}>{desc}</desc>
      <g
        fill="none"
        stroke="currentColor"
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {children}
      </g>
    </svg>
  );
}

/* ------------------------------- Celular ------------------------------- */

function Celular() {
  return (
    <Svg
      id="dg-celular"
      title="Diagrama de una célula eucariota"
      desc="Célula con membrana, núcleo y nucléolo, retículo endoplasmático rugoso, aparato de Golgi, mitocondria y un canal de membrana."
    >
      <circle cx={300} cy={180} r={118} fill="var(--dg)" fillOpacity={0.07} />
      <circle cx={300} cy={180} r={104} />
      {/* canal de membrana */}
      <rect
        x={392}
        y={150}
        width={18}
        height={60}
        rx={4}
        fill="var(--dg)"
        fillOpacity={0.2}
        stroke="var(--dg)"
      />
      <path d="M401 138 v-12 M401 222 v12" stroke="var(--dg)" />
      {/* núcleo */}
      <circle
        cx={265}
        cy={170}
        r={46}
        fill="var(--dg)"
        fillOpacity={0.16}
        stroke="var(--dg)"
        strokeWidth={2.2}
      />
      <circle
        cx={265}
        cy={170}
        r={13}
        fill="var(--dg)"
        fillOpacity={0.35}
        stroke="none"
      />
      {/* RER */}
      <path d="M205 210 q18 -14 36 0 q18 14 36 0 M203 226 q18 -14 36 0 q18 14 36 0" />
      <circle cx={228} cy={204} r={3.4} fill="currentColor" stroke="none" />
      <circle cx={256} cy={218} r={3.4} fill="currentColor" stroke="none" />
      <circle cx={284} cy={204} r={3.4} fill="currentColor" stroke="none" />
      {/* Golgi */}
      <path d="M345 118 q28 -16 52 0 M340 134 q28 -16 60 0 M348 150 q24 -14 44 0" />
      {/* mitocondria */}
      <g transform="rotate(-24 330 250)">
        <rect
          x={298}
          y={232}
          width={66}
          height={34}
          rx={17}
          fill="var(--dg)"
          fillOpacity={0.12}
        />
        <path d="M312 249 q8 -12 16 0 q8 12 16 0 q8 -12 14 0" />
      </g>
      {/* lisosoma / vesículas */}
      <circle cx={225} cy={120} r={10} />
      <circle cx={355} cy={205} r={8} />
      <Guide x1={428} y1={160} x2={488} y2={116} />
      <Lbl x={520} y={112} anchor="start" strong>
        Canal de
      </Lbl>
      <Lbl x={520} y={128} anchor="start" strong>
        membrana
      </Lbl>
      <Guide x1={292} y1={148} x2={400} y2={76} />
      <Lbl x={404} y={72} anchor="start">
        Núcleo y nucléolo
      </Lbl>
      <Guide x1={252} y1={228} x2={150} y2={282} />
      <Lbl x={146} y={298} anchor="end">
        RER
      </Lbl>
      <Guide x1={393} y1={124} x2={470} y2={196} />
      <Lbl x={474} y={202} anchor="start">
        Aparato de Golgi
      </Lbl>
      <Guide x1={330} y1={268} x2={428} y2={300} />
      <Lbl x={432} y={306} anchor="start" strong>
        Mitocondria
      </Lbl>
    </Svg>
  );
}

/* --------------------------- Musculoesquelético --------------------------- */

function Musculoesqueletico() {
  return (
    <Svg
      id="dg-musculoesqueletico"
      title="Diagrama de hueso largo y músculo con tendón"
      desc="Esquema de un hueso largo con osteona y médula, y un músculo unido al hueso por un tendón."
    >
      {/* hueso largo (diagonal) */}
      <path
        d="M250 250 q-30 -52 10 -86 q30 -26 66 -10 l70 34 q36 18 30 52 q-6 32 -42 38 l-96 16 q-28 4 -38 -44 Z"
        fill="var(--dg)"
        fillOpacity={0.1}
        stroke="var(--dg)"
        strokeWidth={2.4}
      />
      <ellipse
        cx={352}
        cy={222}
        rx={30}
        ry={16}
        transform="rotate(24 352 222)"
        fill="currentColor"
        fillOpacity={0.1}
      />
      <path
        d="M300 196 q40 20 78 44 M292 224 q42 18 84 42"
        strokeOpacity={0.55}
      />
      <circle cx={318} cy={212} r={8} />
      <circle cx={338} cy={228} r={8} />
      {/* músculo + tendón */}
      <path
        d="M96 92 q70 -30 128 8 q30 20 22 52 q-10 40 -60 44 q-58 4 -86 -30 q-22 -26 -4 -74 Z"
        fill="var(--dg)"
        fillOpacity={0.14}
      />
      <path
        d="M130 128 q34 14 72 22 M124 152 q36 12 74 16"
        strokeOpacity={0.5}
      />
      <path d="M196 176 q48 26 88 44" stroke="var(--dg)" strokeWidth={3} />
      <path
        d="M204 182 q46 26 84 42 M212 174 q44 24 80 38"
        stroke="var(--dg)"
        strokeOpacity={0.5}
      />
      <Guide x1={160} y1={104} x2={120} y2={60} />
      <Lbl x={116} y={56} anchor="end" strong>
        Músculo
      </Lbl>
      <Guide x1={246} y1={196} x2={440} y2={140} />
      <Lbl x={444} y={136} anchor="start">
        Tendón
      </Lbl>
      <Guide x1={322} y1={218} x2={322} y2={306} />
      <Lbl x={322} y={324} anchor="middle">
        Hueso compacto (osteona)
      </Lbl>
      <Guide x1={368} y1={232} x2={472} y2={272} />
      <Lbl x={476} y={278} anchor="start">
        Médula ósea
      </Lbl>
    </Svg>
  );
}

/* ------------------------------ Tegumentario ------------------------------ */

function Tegumentario() {
  return (
    <Svg
      id="dg-tegumentario"
      title="Diagrama de la piel en corte"
      desc="Corte de piel con epidermis, dermis e hipodermis, folículo piloso, glándula sebácea y glándula sudorípara."
    >
      <path
        d="M120 118 q80 -22 160 0 q80 22 160 0 l0 26 q-80 22 -160 0 q-80 -22 -160 0 Z"
        fill="var(--dg)"
        fillOpacity={0.2}
      />
      <rect
        x={120}
        y={144}
        width={320}
        height={86}
        fill="var(--dg)"
        fillOpacity={0.07}
      />
      <path d="M120 144 h320 M120 230 h320 M120 282 h320" />
      <path
        d="M120 282 q80 20 160 0 q80 -20 160 0 l0 44 q-80 20 -160 0 q-80 -20 -160 0 Z"
        fill="currentColor"
        fillOpacity={0.06}
      />
      {/* folículo + pelo */}
      <path d="M252 96 q44 40 20 118" stroke="var(--dg)" strokeWidth={4} />
      <path
        d="M252 96 q44 40 20 118"
        stroke="var(--dg)"
        strokeOpacity={0.35}
        strokeWidth={10}
      />
      <path d="M272 214 l-4 58 M268 214 l6 54" />
      {/* glándula sebácea */}
      <circle cx={238} cy={176} r={9} fill="var(--dg)" fillOpacity={0.2} />
      <circle cx={254} cy={170} r={8} fill="var(--dg)" fillOpacity={0.2} />
      <circle cx={244} cy={192} r={8} fill="var(--dg)" fillOpacity={0.2} />
      {/* glándula sudorípara */}
      <path d="M356 236 q-26 16 -6 34 q18 16 34 2 q14 -12 2 -28 M368 244 q-12 40 -4 74" />
      {/* vaso */}
      <path d="M440 118 q-14 70 0 208" strokeOpacity={0.45} />
      <Guide x1={320} y1={128} x2={478} y2={96} />
      <Lbl x={482} y={92} anchor="start" strong>
        Epidermis
      </Lbl>
      <Guide x1={430} y1={190} x2={482} y2={172} />
      <Lbl x={486} y={176} anchor="start">
        Dermis
      </Lbl>
      <Guide x1={424} y1={300} x2={482} y2={282} />
      <Lbl x={486} y={286} anchor="start">
        Hipodermis
      </Lbl>
      <Guide x1={246} y1={170} x2={120} y2={104} />
      <Lbl x={116} y={100} anchor="end">
        Glándula sebácea
      </Lbl>
      <Guide x1={360} y1={268} x2={520} y2={316} />
      <Lbl x={524} y={322} anchor="start">
        Glándula sudorípara
      </Lbl>
      <Lbl x={120} y={112} anchor="end">
        Pelo
      </Lbl>
    </Svg>
  );
}

/* ------------------------------ Sangre e inmune ------------------------------ */

function SangreInmune() {
  return (
    <Svg
      id="dg-sangre-inmune"
      title="Diagrama de elementos formes de la sangre"
      desc="Eritrocito bicóncavo, neutrófilo con núcleo multilobulado, plaqueta y anticuerpo en forma de Y."
    >
      <circle
        cx={190}
        cy={150}
        r={62}
        fill="var(--dg)"
        fillOpacity={0.14}
        stroke="var(--dg)"
        strokeWidth={2.4}
      />
      <circle
        cx={190}
        cy={150}
        r={26}
        fill="var(--surface)"
        strokeOpacity={0.6}
      />
      {/* neutrófilo */}
      <circle cx={380} cy={150} r={56} />
      <circle
        cx={362}
        cy={140}
        r={17}
        fill="var(--dg)"
        fillOpacity={0.18}
        stroke="var(--dg)"
      />
      <circle
        cx={392}
        cy={136}
        r={15}
        fill="var(--dg)"
        fillOpacity={0.18}
        stroke="var(--dg)"
      />
      <circle
        cx={380}
        cy={168}
        r={16}
        fill="var(--dg)"
        fillOpacity={0.18}
        stroke="var(--dg)"
      />
      {/* plaqueta */}
      <ellipse
        cx={170}
        cy={278}
        rx={34}
        ry={16}
        fill="var(--dg)"
        fillOpacity={0.25}
        stroke="var(--dg)"
        transform="rotate(-18 170 278)"
      />
      {/* anticuerpo */}
      <g stroke="var(--dg)" strokeWidth={3}>
        <path d="M420 250 v34 M420 284 l-22 24 M420 284 l22 24" />
      </g>
      <circle cx={398} cy={274} r={5} fill="var(--dg)" stroke="none" />
      <circle cx={442} cy={274} r={5} fill="var(--dg)" stroke="none" />
      <Guide x1={190} y1={92} x2={190} y2={44} />
      <Lbl x={190} y={38} anchor="middle" strong>
        Eritrocito
      </Lbl>
      <Guide x1={380} y1={96} x2={380} y2={44} />
      <Lbl x={380} y={38} anchor="middle">
        Neutrófilo
      </Lbl>
      <Guide x1={196} y1={284} x2={268} y2={306} />
      <Lbl x={272} y={312} anchor="start">
        Plaqueta
      </Lbl>
      <Guide x1={442} y1={282} x2={512} y2={258} />
      <Lbl x={516} y={262} anchor="start" strong>
        Anticuerpo
      </Lbl>
    </Svg>
  );
}

/* ------------------------------ Cardiovascular ------------------------------ */

function Cardiovascular() {
  return (
    <Svg
      id="dg-cardiovascular"
      title="Diagrama del corazón y la circulación"
      desc="Corazón con sus cavidades, la aorta y un circuito simplificado hacia pulmones y cuerpo."
    >
      {/* pulmones */}
      <ellipse
        cx={150}
        cy={170}
        rx={56}
        ry={82}
        fill="currentColor"
        fillOpacity={0.05}
      />
      <ellipse
        cx={490}
        cy={170}
        rx={56}
        ry={82}
        fill="currentColor"
        fillOpacity={0.05}
      />
      <path
        d="M176 128 q30 34 22 78 M464 128 q-30 34 -22 78"
        strokeOpacity={0.5}
      />
      {/* corazón */}
      <path
        d="M320 292 C268 246 238 214 238 176 C238 140 264 118 294 118 C308 118 318 128 320 138 C322 128 332 118 346 118 C376 118 402 140 402 176 C402 214 372 246 320 292 Z"
        fill="var(--dg)"
        fillOpacity={0.15}
        stroke="var(--dg)"
        strokeWidth={2.4}
      />
      <path d="M320 140 v120 M252 178 h136" strokeOpacity={0.45} />
      {/* aorta y cavas */}
      <path
        d="M320 118 q0 -34 34 -38 q40 -4 44 26"
        stroke="var(--dg)"
        strokeWidth={3.4}
      />
      <path d="M268 150 v-30 M372 150 v-26" />
      {/* circuitos */}
      <path
        d="M238 180 C180 170 150 150 150 120"
        strokeDasharray="6 6"
        strokeOpacity={0.6}
      />
      <path
        d="M402 180 C460 170 490 150 490 120"
        strokeDasharray="6 6"
        strokeOpacity={0.6}
      />
      <Guide x1={290} y1={200} x2={110} y2={84} />
      <Lbl x={106} y={78} anchor="end">
        Pulmones
      </Lbl>
      <Guide x1={384} y1={96} x2={486} y2={70} />
      <Lbl x={490} y={66} anchor="start" strong>
        Aorta
      </Lbl>
      <Guide x1={270} y1={170} x2={430} y2={312} />
      <Lbl x={434} y={318} anchor="start">
        Ventrículo
      </Lbl>
      <Lbl x={320} y={346} anchor="middle">
        Corazón: 4 cavidades, 2 circuitos
      </Lbl>
    </Svg>
  );
}

/* ------------------------------ Respiratorio ------------------------------ */

function Respiratorio() {
  return (
    <Svg
      id="dg-respiratorio"
      title="Diagrama del árbol bronquial y el alvéolo"
      desc="Tráquea y bronquios hacia ambos pulmones, diafragma y un alvéolo ampliado con su capilar."
    >
      {/* tráquea */}
      <path d="M306 54 v54" strokeWidth={5} />
      <path d="M292 66 h28 M292 82 h28 M292 98 h28" strokeOpacity={0.6} />
      <path d="M306 108 q-6 26 -44 40 M306 108 q6 26 44 40" strokeWidth={4} />
      {/* pulmones */}
      <path
        d="M238 160 q-48 60 -34 128 q8 40 52 44 l28 0 q22 -80 -6 -150 q-16 -36 -40 -22 Z"
        fill="var(--dg)"
        fillOpacity={0.09}
      />
      <path
        d="M374 160 q48 60 34 128 q-8 40 -52 44 l-28 0 q-22 -80 6 -150 q16 -36 40 -22 Z"
        fill="var(--dg)"
        fillOpacity={0.09}
      />
      {/* bronquiolos */}
      <path
        d="M262 190 q-24 10 -30 34 M262 210 q-28 2 -38 22 M350 190 q24 10 30 34 M350 210 q28 2 38 22"
        strokeOpacity={0.55}
      />
      {/* diafragma */}
      <path d="M176 330 q144 -44 288 0" stroke="var(--dg)" strokeWidth={3} />
      {/* alvéolo ampliado */}
      <g transform="translate(500 252)">
        <path
          d="M0 -34 q34 10 30 40 q-4 26 -30 30 q-26 -4 -30 -30 q-4 -30 30 -40 Z"
          fill="var(--dg)"
          fillOpacity={0.14}
          stroke="var(--dg)"
        />
        <path d="M-52 -8 q52 22 104 0" stroke="var(--dg)" strokeWidth={4} />
        <circle cx={-14} cy={6} r={4} fill="currentColor" stroke="none" />
        <circle cx={14} cy={10} r={4} fill="currentColor" stroke="none" />
      </g>
      <Guide x1={306} y1={80} x2={170} y2={56} />
      <Lbl x={166} y={52} anchor="end">
        Tráquea
      </Lbl>
      <Guide x1={352} y1={140} x2={470} y2={110} />
      <Lbl x={474} y={106} anchor="start">
        Bronquios
      </Lbl>
      <Guide x1={490} y1={252} x2={560} y2={190} />
      <Lbl x={564} y={186} anchor="start" strong>
        Alvéolo y capilar
      </Lbl>
      <Guide x1={300} y1={318} x2={300} y2={344} />
      <Lbl x={300} y={356} anchor="middle">
        Diafragma
      </Lbl>
    </Svg>
  );
}

/* ------------------------------- Digestivo ------------------------------- */

function Digestivo() {
  return (
    <Svg
      id="dg-digestivo"
      title="Diagrama del tubo digestivo"
      desc="Esófago, estómago, hígado, intestino delgado y colon en un recorrido simplificado."
    >
      <path d="M300 52 v86" strokeWidth={4} />
      {/* estómago */}
      <path
        d="M300 138 q52 4 54 44 q2 38 -34 50 q-38 12 -60 -8 q-18 -18 -6 -44 q10 -24 20 -30 q10 -8 26 -12 Z"
        fill="var(--dg)"
        fillOpacity={0.14}
        stroke="var(--dg)"
        strokeWidth={2.4}
      />
      <path d="M292 160 q30 24 34 52" strokeOpacity={0.5} />
      {/* hígado */}
      <path
        d="M356 108 q70 -20 118 6 q30 16 18 36 q-14 22 -64 22 l-70 0 q-26 -6 -24 -28 q2 -22 22 -36 Z"
        fill="var(--dg)"
        fillOpacity={0.1}
      />
      <path d="M400 116 q-8 28 -4 52" strokeOpacity={0.5} />
      {/* intestino delgado */}
      <path d="M286 232 q-34 18 -10 36 q22 16 44 4 q26 -14 16 -32 q-8 -18 -30 -14 l-8 4" />
      <path d="M300 282 q40 20 86 8" />
      {/* colon en marco */}
      <path
        d="M214 250 q-16 -60 28 -74 l180 0 q44 14 28 74 l-8 66 q-4 22 -28 22 l-164 0 q-24 0 -28 -22 Z"
        fill="currentColor"
        fillOpacity={0.05}
      />
      <path
        d="M240 330 v-40 M296 330 v-34 M352 330 v-40 M408 330 v-34"
        strokeOpacity={0.4}
      />
      <Guide x1={300} y1={92} x2={170} y2={70} />
      <Lbl x={166} y={66} anchor="end">
        Esófago
      </Lbl>
      <Guide x1={262} y1={196} x2={150} y2={160} />
      <Lbl x={146} y={156} anchor="end" strong>
        Estómago
      </Lbl>
      <Guide x1={430} y1={132} x2={560} y2={150} />
      <Lbl x={564} y={146} anchor="start">
        Hígado
      </Lbl>
      <Guide x1={300} y1={290} x2={470} y2={300} />
      <Lbl x={474} y={306} anchor="start">
        Intestino delgado
      </Lbl>
      <Guide x1={222} y1={272} x2={116} y2={292} />
      <Lbl x={112} y={298} anchor="end" strong>
        Colon
      </Lbl>
    </Svg>
  );
}

/* -------------------------------- Urinario -------------------------------- */

function Urinario() {
  return (
    <Svg
      id="dg-urinario"
      title="Diagrama del riñón y la nefrona"
      desc="Riñón con corteza y médula, uréter, y una nefrona ampliada con glomérulo y asa de Henle."
    >
      {/* riñón */}
      <path
        d="M196 250 q-58 -40 -44 -102 q12 -54 62 -66 q58 -14 88 22 q28 34 12 84 q-14 46 -56 58 q-36 10 -62 4 Z"
        fill="var(--dg)"
        fillOpacity={0.1}
        stroke="var(--dg)"
        strokeWidth={2.4}
      />
      <path d="M208 128 q44 30 30 74 q-10 34 -38 46" strokeOpacity={0.55} />
      <path d="M262 142 q-10 44 12 76" strokeOpacity={0.45} />
      <path d="M250 236 q26 20 52 12 l10 56" />
      {/* nefrona ampliada */}
      <g transform="translate(468 150)">
        <circle
          cx={0}
          cy={0}
          r={21}
          fill="var(--dg)"
          fillOpacity={0.18}
          stroke="var(--dg)"
        />
        <path
          d="M-12 -6 q12 -12 24 0 q10 10 0 20 q-12 10 -24 0"
          stroke="var(--dg)"
        />
        <path d="M20 6 q30 4 26 30 q-4 22 -28 24 l-4 52 q0 20 18 22 l0 34" />
        <path d="M18 14 q-30 10 -34 36 l2 48" strokeOpacity={0.55} />
        <path d="M32 168 q26 6 44 -4" />
      </g>
      <Guide x1={196} y1={120} x2={120} y2={84} />
      <Lbl x={116} y={80} anchor="end">
        Corteza
      </Lbl>
      <Guide x1={282} y1={214} x2={420} y2={250} />
      <Lbl x={424} y={256} anchor="start">
        Médula
      </Lbl>
      <Guide x1={296} y1={262} x2={296} y2={316} />
      <Lbl x={296} y={334} anchor="middle">
        Uréter
      </Lbl>
      <Guide x1={468} y1={130} x2={468} y2={84} />
      <Lbl x={468} y={78} anchor="middle" strong>
        Glomérulo
      </Lbl>
      <Guide x1={500} y1={252} x2={560} y2={300} />
      <Lbl x={564} y={306} anchor="start">
        Asa de Henle
      </Lbl>
    </Svg>
  );
}

/* -------------------------------- Nervioso -------------------------------- */

function Nervioso() {
  return (
    <Svg
      id="dg-nervioso"
      title="Diagrama de una neurona"
      desc="Neurona multipolar con dendritas, soma, axón mielinizado y terminales sinápticas."
    >
      {/* dendritas */}
      <path d="M168 150 q-44 -34 -84 -30 M168 168 q-50 -8 -86 14 M168 186 q-42 20 -62 52 M176 140 q-24 -44 -58 -58" />
      <path
        d="M118 158 q-28 -14 -52 -10 M120 196 q-24 6 -40 22"
        strokeOpacity={0.6}
      />
      {/* soma */}
      <circle
        cx={196}
        cy={176}
        r={34}
        fill="var(--dg)"
        fillOpacity={0.16}
        stroke="var(--dg)"
        strokeWidth={2.4}
      />
      <circle
        cx={196}
        cy={176}
        r={8}
        fill="var(--dg)"
        fillOpacity={0.4}
        stroke="none"
      />
      {/* axón + mielina */}
      <path d="M228 176 h286" strokeWidth={3} />
      <rect
        x={252}
        y={162}
        width={58}
        height={28}
        rx={13}
        fill="var(--dg)"
        fillOpacity={0.16}
        stroke="var(--dg)"
      />
      <rect
        x={326}
        y={162}
        width={58}
        height={28}
        rx={13}
        fill="var(--dg)"
        fillOpacity={0.16}
        stroke="var(--dg)"
      />
      <rect
        x={400}
        y={162}
        width={58}
        height={28}
        rx={13}
        fill="var(--dg)"
        fillOpacity={0.16}
        stroke="var(--dg)"
      />
      {/* terminales */}
      <path d="M514 176 q30 -22 52 -12 M514 176 q32 0 54 10 M514 176 q28 24 50 18" />
      <circle cx={570} cy={162} r={5} fill="var(--dg)" stroke="none" />
      <circle cx={574} cy={188} r={5} fill="var(--dg)" stroke="none" />
      <circle cx={568} cy={196} r={5} fill="var(--dg)" stroke="none" />
      <Guide x1={120} y1={150} x2={84} y2={96} />
      <Lbl x={80} y={92} anchor="end">
        Dendritas
      </Lbl>
      <Guide x1={190} y1={146} x2={190} y2={86} />
      <Lbl x={190} y={80} anchor="middle" strong>
        Soma
      </Lbl>
      <Guide x1={356} y1={162} x2={356} y2={96} />
      <Lbl x={356} y={90} anchor="middle">
        Vaina de mielina
      </Lbl>
      <path d="M310 190 h0" />
      <Guide x1={470} y1={190} x2={470} y2={262} />
      <Lbl x={470} y={280} anchor="middle">
        Axón
      </Lbl>
      <Guide x1={556} y1={176} x2={556} y2={282} />
      <Lbl x={556} y={300} anchor="middle" strong>
        Sinapsis
      </Lbl>
    </Svg>
  );
}

/* -------------------------------- Endocrino -------------------------------- */

function Endocrino() {
  return (
    <Svg
      id="dg-endocrino"
      title="Diagrama del eje endocrino hipotálamo-hipófisis"
      desc="Hipotálamo e hipófisis en la cabeza y glándulas diana: tiroides, suprarrenal y páncreas."
    >
      {/* cabeza esquemática */}
      <circle cx={300} cy={128} r={66} fill="currentColor" fillOpacity={0.04} />
      <path d="M268 96 q32 -26 64 0" strokeOpacity={0.5} />
      <circle
        cx={300}
        cy={128}
        r={15}
        fill="var(--dg)"
        fillOpacity={0.2}
        stroke="var(--dg)"
      />
      <circle
        cx={300}
        cy={156}
        r={9}
        fill="var(--dg)"
        fillOpacity={0.35}
        stroke="var(--dg)"
      />
      <path d="M300 143 v6" />
      <path
        d="M300 190 q0 16 0 26"
        strokeDasharray="5 5"
        stroke="var(--dg)"
        strokeWidth={2.6}
      />
      {/* tiroides */}
      <g transform="translate(300 248)">
        <path
          d="M-30 -12 q30 16 0 34 q-16 8 -26 -2 q-6 -14 6 -24 q12 -10 20 -8 Z"
          fill="var(--dg)"
          fillOpacity={0.14}
        />
        <path
          d="M30 -12 q-30 16 0 34 q16 8 26 -2 q6 -14 -6 -24 q-12 -10 -20 -8 Z"
          fill="var(--dg)"
          fillOpacity={0.14}
        />
        <path d="M0 -14 v28" strokeOpacity={0.5} />
      </g>
      {/* suprarrenal */}
      <g transform="translate(168 296)">
        <path
          d="M-26 10 q-6 -26 22 -28 q26 -2 28 22 q2 20 -20 24 q-24 4 -30 -18 Z"
          fill="var(--dg)"
          fillOpacity={0.12}
          stroke="var(--dg)"
        />
      </g>
      {/* páncreas */}
      <path
        d="M392 300 q44 -18 86 -4 q20 6 14 20 q-6 14 -40 12 l-52 -4 q-20 -2 -18 -16 q2 -10 10 -8 Z"
        fill="var(--dg)"
        fillOpacity={0.14}
        stroke="var(--dg)"
      />
      <Guide x1={300} y1={114} x2={150} y2={84} />
      <Lbl x={146} y={80} anchor="end" strong>
        Hipotálamo
      </Lbl>
      <Guide x1={312} y1={158} x2={448} y2={140} />
      <Lbl x={452} y={136} anchor="start">
        Hipófisis
      </Lbl>
      <Guide x1={330} y1={252} x2={470} y2={230} />
      <Lbl x={474} y={226} anchor="start">
        Tiroides
      </Lbl>
      <Guide x1={182} y1={288} x2={104} y2={318} />
      <Lbl x={100} y={324} anchor="end">
        Suprarrenal
      </Lbl>
      <Guide x1={452} y1={310} x2={528} y2={282} />
      <Lbl x={532} y={286} anchor="start" strong>
        Páncreas
      </Lbl>
    </Svg>
  );
}

/* ------------------------------- Reproductor ------------------------------- */

function Reproductor() {
  return (
    <Svg
      id="dg-reproductor"
      title="Diagrama del sistema reproductor femenino"
      desc="Útero, trompas uterinas, ovarios con folículos y vagina en un esquema frontal."
    >
      {/* útero */}
      <path
        d="M320 300 q-8 -66 -34 -96 q-18 -20 -4 -40 q12 -18 38 -18 q26 0 38 18 q14 20 -4 40 q-26 30 -34 96 Z"
        fill="var(--dg)"
        fillOpacity={0.14}
        stroke="var(--dg)"
        strokeWidth={2.4}
      />
      <path
        d="M320 164 q-8 36 0 70 q8 -34 0 -70 Z"
        fill="var(--dg)"
        fillOpacity={0.28}
        stroke="none"
      />
      {/* trompas y ovarios */}
      <path
        d="M292 170 q-64 -28 -96 -8 M348 170 q64 -28 96 -8"
        strokeWidth={3}
      />
      <path
        d="M196 162 q-8 22 10 34 M444 162 q8 22 -10 34"
        strokeOpacity={0.6}
      />
      <ellipse
        cx={186}
        cy={198}
        rx={32}
        ry={24}
        fill="var(--dg)"
        fillOpacity={0.12}
        stroke="var(--dg)"
        transform="rotate(-16 186 198)"
      />
      <ellipse
        cx={454}
        cy={198}
        rx={32}
        ry={24}
        fill="var(--dg)"
        fillOpacity={0.12}
        stroke="var(--dg)"
        transform="rotate(16 454 198)"
      />
      <circle
        cx={176}
        cy={192}
        r={6}
        fill="var(--dg)"
        fillOpacity={0.4}
        stroke="none"
      />
      <circle
        cx={196}
        cy={204}
        r={6}
        fill="var(--dg)"
        fillOpacity={0.4}
        stroke="none"
      />
      <circle
        cx={444}
        cy={192}
        r={6}
        fill="var(--dg)"
        fillOpacity={0.4}
        stroke="none"
      />
      <circle
        cx={464}
        cy={204}
        r={6}
        fill="var(--dg)"
        fillOpacity={0.4}
        stroke="none"
      />
      {/* vagina */}
      <path d="M320 300 v26 M306 326 h28" />
      <Guide x1={186} y1={182} x2={110} y2={130} />
      <Lbl x={106} y={126} anchor="end" strong>
        Ovario
      </Lbl>
      <Guide x1={244} y1={156} x2={196} y2={92} />
      <Lbl x={192} y={88} anchor="end">
        Trompa uterina
      </Lbl>
      <Guide x1={340} y1={200} x2={470} y2={168} />
      <Lbl x={474} y={164} anchor="start">
        Útero
      </Lbl>
      <Guide x1={322} y1={314} x2={470} y2={310} />
      <Lbl x={474} y={316} anchor="start">
        Vagina
      </Lbl>
    </Svg>
  );
}

/* -------------------------------- Sentidos -------------------------------- */

function Sentidos() {
  return (
    <Svg
      id="dg-sentidos"
      title="Diagrama del ojo en corte"
      desc="Ojo con córnea, iris, cristalino, retina y nervio óptico en corte sagital."
    >
      <circle cx={300} cy={180} r={118} fill="var(--dg)" fillOpacity={0.06} />
      {/* retina (arco posterior) */}
      <path
        d="M300 66 a114 114 0 0 1 0 228"
        stroke="var(--dg)"
        strokeWidth={5}
        strokeOpacity={0.55}
      />
      <path d="M300 82 a98 98 0 0 1 0 196" strokeOpacity={0.4} />
      {/* vasos retinianos */}
      <path
        d="M398 120 q-40 24 -70 22 M398 240 q-40 -24 -70 -22"
        strokeOpacity={0.45}
      />
      {/* cristalino */}
      <ellipse
        cx={228}
        cy={180}
        rx={20}
        ry={52}
        fill="var(--dg)"
        fillOpacity={0.16}
        stroke="var(--dg)"
        strokeWidth={2.2}
      />
      {/* iris + córnea */}
      <path d="M196 98 q-6 40 2 74 M196 262 q-6 -40 2 -74" strokeWidth={5} />
      <path d="M172 118 q-26 62 0 124" strokeWidth={3.4} />
      {/* nervio óptico */}
      <path d="M414 168 q58 -8 96 14 M414 192 q58 8 96 -14" strokeWidth={3} />
      <Guide x1={180} y1={132} x2={96} y2={92} />
      <Lbl x={92} y={88} anchor="end" strong>
        Córnea
      </Lbl>
      <Guide x1={198} y1={150} x2={140} y2={300} />
      <Lbl x={136} y={316} anchor="end">
        Iris
      </Lbl>
      <Guide x1={228} y1={222} x2={228} y2={316} />
      <Lbl x={228} y={334} anchor="middle">
        Cristalino
      </Lbl>
      <Guide x1={386} y1={112} x2={490} y2={80} />
      <Lbl x={494} y={76} anchor="start" strong>
        Retina
      </Lbl>
      <Guide x1={478} y1={186} x2={536} y2={214} />
      <Lbl x={540} y={220} anchor="start">
        Nervio óptico
      </Lbl>
    </Svg>
  );
}

/* ------------------------------- Índice / API ------------------------------- */

const DIAGRAMS: Record<string, ComponentType> = {
  celular: Celular,
  musculoesqueletico: Musculoesqueletico,
  tegumentario: Tegumentario,
  "sangre-inmune": SangreInmune,
  cardiovascular: Cardiovascular,
  respiratorio: Respiratorio,
  digestivo: Digestivo,
  urinario: Urinario,
  nervioso: Nervioso,
  endocrino: Endocrino,
  reproductor: Reproductor,
  sentidos: Sentidos,
};

export function SystemDiagram({
  systemId,
  className,
}: {
  systemId: string;
  className?: string;
}) {
  const Diagram = DIAGRAMS[systemId];
  if (!Diagram) return null;
  const style = {
    color: "var(--ink-2)",
    "--dg": accentOf(systemId),
  } as CSSProperties;
  return (
    <div className={className} style={style}>
      <Diagram />
    </div>
  );
}
