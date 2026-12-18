import type { CSSProperties, ReactNode } from "react";
import { accentOf } from "../../data";

/* Diagramas por unidad del curso de histología (inline, sin assets).
   Se dibujan con currentColor y var(--dg) (acento del sistema de la unidad). */

function Lbl({
  x,
  y,
  anchor = "middle",
  strong = false,
  size = 12,
  children,
}: {
  x: number;
  y: number;
  anchor?: "start" | "middle" | "end";
  strong?: boolean;
  size?: number;
  children: ReactNode;
}) {
  return (
    <text
      x={x}
      y={y}
      textAnchor={anchor}
      fontSize={size}
      fontWeight={strong ? 700 : 600}
      fill="currentColor"
      stroke="none"
      fillOpacity={strong ? 0.95 : 0.7}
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

/* 1 · Membrana celular y transporte */
function MembranaTransporte() {
  return (
    <Svg
      id="ud-membrana"
      title="Membrana plasmática y transporte"
      desc="Bicapa de fosfolípidos con canal, bomba Na/K y glucosa entrando por un cotransportador."
    >
      <g>
        {Array.from({ length: 15 }, (_, i) => {
          const x = 140 + i * 24;
          return (
            <g key={i}>
              <circle
                cx={x}
                cy={150}
                r={7}
                fill="var(--dg)"
                fillOpacity={0.25}
              />
              <circle
                cx={x}
                cy={210}
                r={7}
                fill="var(--dg)"
                fillOpacity={0.25}
              />
              <path
                d={`M${x - 3} 157 v22 M${x + 3} 157 v22 M${x - 3} 203 v-22 M${x + 3} 203 v-22`}
                strokeOpacity={0.5}
                strokeWidth={1.2}
              />
            </g>
          );
        })}
        <rect
          x={330}
          y={142}
          width={26}
          height={76}
          rx={6}
          fill="var(--dg)"
          fillOpacity={0.22}
          stroke="var(--dg)"
        />
        <path d="M343 120 v20 M343 220 v20" stroke="var(--dg)" />
        <circle
          cx={470}
          cy={170}
          r={14}
          fill="var(--dg)"
          fillOpacity={0.18}
          stroke="var(--dg)"
        />
        <path d="M470 196 v-12" stroke="var(--dg)" />
        <path d="M456 196 h28" stroke="var(--dg)" strokeWidth={2.6} />
        <text
          x={470}
          y={168}
          textAnchor="middle"
          fontSize={10}
          fill="currentColor"
          stroke="none"
          fontWeight={700}
        >
          ATP
        </text>
        <circle
          cx={250}
          cy={110}
          r={9}
          fill="currentColor"
          fillOpacity={0.14}
        />
        <path
          d="M250 119 v20 q0 8 -10 12"
          strokeDasharray="4 3"
          strokeOpacity={0.6}
        />
        <circle
          cx={236}
          cy={160}
          r={8}
          fill="var(--dg)"
          fillOpacity={0.3}
          stroke="var(--dg)"
        />
      </g>
      <Guide x1={343} y1={142} x2={343} y2={92} />
      <Lbl x={343} y={86} strong>
        Canal
      </Lbl>
      <Guide x1={484} y1={196} x2={548} y2={224} />
      <Lbl x={552} y={230} anchor="start">
        Bomba Na⁺/K⁺
      </Lbl>
      <Guide x1={236} y1={160} x2={180} y2={100} />
      <Lbl x={176} y={94} anchor="end">
        Glucosa + Na⁺
      </Lbl>
      <Lbl x={320} y={300}>
        Bicapa anfipática · transporte pasivo y activo
      </Lbl>
    </Svg>
  );
}

/* 2 · Organelos no membranosos y citoesqueleto */
function OrganelosNoMembranosos() {
  return (
    <Svg
      id="ud-nomem"
      title="Citoesqueleto y organelos no membranosos"
      desc="Filamento de actina, microtúbulo, filamento intermedio, proteasoma y centríolo."
    >
      <path
        d="M90 96 q40 -20 80 0 q40 20 80 0 q40 -20 80 0"
        stroke="var(--dg)"
        strokeWidth={4}
      />
      <circle cx={110} cy={88} r={4} fill="var(--dg)" stroke="none" />
      <circle cx={230} cy={96} r={4} fill="var(--dg)" stroke="none" />
      <path d="M90 150 h240" strokeWidth={7} strokeOpacity={0.5} />
      <path d="M330 150 h0" />
      <path d="M90 200 q60 16 120 0 q60 -16 120 0" strokeDasharray="10 5" />
      <g transform="translate(430 120)">
        <rect x={-60} y={-32} width={120} height={64} rx={10} />
        <path
          d="M-40 -32 v64 M-20 -32 v64 M0 -32 v64 M20 -32 v64 M40 -32 v64"
          strokeOpacity={0.4}
        />
        <path d="M-70 0 h10 M60 0 h10" />
      </g>
      <g transform="translate(470 250)">
        <rect x={-34} y={-26} width={30} height={52} rx={8} />
        <rect x={4} y={-26} width={30} height={52} rx={8} />
        <path
          d="M-24 -26 v-10 M-14 -26 v-10 M14 -26 v-10 M24 -26 v-10"
          strokeOpacity={0.5}
        />
      </g>
      <Guide x1={170} y1={80} x2={170} y2={48} />
      <Lbl x={170} y={42} strong>
        Actina F
      </Lbl>
      <Guide x1={210} y1={150} x2={210} y2={290} />
      <Lbl x={210} y={310}>
        Microtúbulo
      </Lbl>
      <Guide x1={210} y1={206} x2={330} y2={250} />
      <Lbl x={334} y={256} anchor="start">
        Filamento intermedio
      </Lbl>
      <Guide x1={500} y1={120} x2={560} y2={80} />
      <Lbl x={564} y={76} anchor="start" strong>
        Proteasoma 26S
      </Lbl>
      <Guide x1={500} y1={250} x2={556} y2={292} />
      <Lbl x={560} y={298} anchor="start">
        Centríolo
      </Lbl>
    </Svg>
  );
}

/* 3 · Organelos membranosos y núcleo */
function OrganelosMembranosos() {
  return (
    <Svg
      id="ud-mem"
      title="Organelos membranosos y núcleo"
      desc="Célula con núcleo, RER, REL, Golgi, mitocondria, lisosoma y peroxisoma."
    >
      <circle cx={300} cy={180} r={128} fill="var(--dg)" fillOpacity={0.05} />
      <circle
        cx={262}
        cy={150}
        r={56}
        fill="var(--dg)"
        fillOpacity={0.12}
        stroke="var(--dg)"
        strokeWidth={2.4}
      />
      <circle
        cx={262}
        cy={150}
        r={16}
        fill="var(--dg)"
        fillOpacity={0.35}
        stroke="none"
      />
      <path
        d="M218 150 a44 44 0 0 1 44 -44"
        stroke="var(--dg)"
        strokeOpacity={0.6}
      />
      <g>
        <path d="M210 230 q20 -14 40 0 q20 14 40 0 M208 248 q20 -14 40 0 q20 14 40 0" />
        <circle cx={232} cy={224} r={3} fill="currentColor" stroke="none" />
        <circle cx={272} cy={242} r={3} fill="currentColor" stroke="none" />
      </g>
      <path d="M330 96 q26 -14 48 0 q26 14 48 0" strokeDasharray="6 4" />
      <g>
        <path d="M352 122 q20 -12 40 0 M348 136 q20 -12 44 0 M354 150 q18 -10 36 0" />
      </g>
      <g transform="translate(150 280)">
        <ellipse
          cx={0}
          cy={0}
          rx={30}
          ry={15}
          fill="var(--dg)"
          fillOpacity={0.14}
        />
        <path d="M-18 -3 q7 -9 14 0 q7 9 14 0" />
      </g>
      <circle cx={350} cy={230} r={14} fill="var(--dg)" fillOpacity={0.15} />
      <circle
        cx={350}
        cy={230}
        r={5}
        fill="var(--dg)"
        fillOpacity={0.35}
        stroke="none"
      />
      <circle cx={300} cy={290} r={11} />
      <circle cx={300} cy={290} r={4} fill="var(--dg)" stroke="none" />
      <Guide x1={262} y1={94} x2={262} y2={48} />
      <Lbl x={262} y={42} strong>
        Núcleo (ADN, nucléolo)
      </Lbl>
      <Guide x1={222} y1={258} x2={136} y2={318} />
      <Lbl x={132} y={324} anchor="end">
        RER ribosomas
      </Lbl>
      <Guide x1={372} y1={100} x2={470} y2={70} />
      <Lbl x={474} y={66} anchor="start">
        REL
      </Lbl>
      <Guide x1={392} y1={140} x2={470} y2={150} />
      <Lbl x={474} y={154} anchor="start" strong>
        Golgi
      </Lbl>
      <Guide x1={176} y1={286} x2={120} y2={260} />
      <Lbl x={116} y={256} anchor="end">
        Mitocondria
      </Lbl>
      <Guide x1={368} y1={234} x2={452} y2={252} />
      <Lbl x={456} y={258} anchor="start">
        Lisosoma
      </Lbl>
      <Guide x1={312} y1={292} x2={380} y2={318} />
      <Lbl x={384} y={324} anchor="start">
        Peroxisoma
      </Lbl>
    </Svg>
  );
}

/* 4 · Tejido epitelial */
function TejidoEpitelial() {
  return (
    <Svg
      id="ud-epidermoide"
      title="Tipos de epitelio"
      desc="Epitelio cúbico simple, seudoestratificado y urotelio en corte."
    >
      <g>
        <path
          d="M120 120 h150 v30 h-150 Z"
          fill="var(--dg)"
          fillOpacity={0.12}
        />
        <path
          d="M120 150 h150 v30 h-150 Z"
          fill="var(--dg)"
          fillOpacity={0.06}
        />
        <circle cx={145} cy={135} r={6} strokeOpacity={0.6} />
        <circle cx={195} cy={135} r={6} strokeOpacity={0.6} />
        <circle cx={245} cy={135} r={6} strokeOpacity={0.6} />
        <circle cx={170} cy={165} r={6} strokeOpacity={0.6} />
        <circle cx={220} cy={165} r={6} strokeOpacity={0.6} />
        <path d="M120 120 h150" strokeWidth={3} />
      </g>
      <g>
        <path d="M330 120 h150" strokeWidth={3} />
        <path
          d="M340 120 v60 M370 120 v60 M400 120 v60 M430 120 v60 M460 120 v60"
          strokeOpacity={0.45}
        />
        <circle cx={345} cy={170} r={5} />
        <circle cx={368} cy={160} r={5} />
        <circle cx={396} cy={170} r={5} />
        <circle cx={424} cy={158} r={5} />
        <circle cx={455} cy={168} r={5} />
        <path
          d="M338 120 q6 -12 12 0 M366 120 q6 -12 12 0 M394 120 q6 -12 12 0 M422 120 q6 -12 12 0 M452 120 q6 -12 12 0"
          strokeOpacity={0.6}
        />
        <path d="M330 180 h150" strokeOpacity={0.5} />
      </g>
      <g>
        <path d="M120 280 q70 -36 150 0" fill="var(--dg)" fillOpacity={0.12} />
        <path
          d="M132 282 v26 M170 264 v44 M210 254 v54 M250 264 v44 M258 282 v26"
          strokeOpacity={0.5}
        />
        <path d="M112 308 h168" strokeOpacity={0.5} />
      </g>
      <Lbl x={195} y={104} strong>
        Cúbico simple (conductos)
      </Lbl>
      <Lbl x={405} y={104} strong>
        Seudoestratificado (vía aérea)
      </Lbl>
      <Lbl x={195} y={342} strong>
        Urotelio (vejiga)
      </Lbl>
    </Svg>
  );
}

/* 5 · Tejido conectivo */
function TejidoConectivo() {
  return (
    <Svg
      id="ud-conectivo"
      title="Tejido conectivo"
      desc="Matriz con haces de colágeno, fibroblasto, mastocito y adipocito."
    >
      <path
        d="M80 100 q90 26 180 0 q90 -26 180 0"
        stroke="var(--dg)"
        strokeWidth={3.4}
      />
      <path
        d="M80 130 q90 26 180 0 q90 -26 180 0"
        strokeWidth={2}
        strokeOpacity={0.55}
      />
      <path
        d="M80 160 q90 26 180 0 q90 -26 180 0"
        strokeDasharray="8 5"
        strokeOpacity={0.6}
      />
      <g transform="translate(210 210)">
        <ellipse
          cx={0}
          cy={0}
          rx={46}
          ry={18}
          fill="var(--dg)"
          fillOpacity={0.14}
        />
        <ellipse cx={6} cy={0} rx={12} ry={7} />
      </g>
      <circle cx={370} cy={230} r={20} fill="var(--dg)" fillOpacity={0.14} />
      {[0, 60, 120, 180, 240, 300].map((a, i) => (
        <circle
          key={i}
          cx={370 + 11 * Math.cos((a * Math.PI) / 180)}
          cy={230 + 11 * Math.sin((a * Math.PI) / 180)}
          r={2.6}
          fill="var(--dg)"
          stroke="none"
        />
      ))}
      <circle cx={470} cy={120} r={34} fill="currentColor" fillOpacity={0.06} />
      <circle cx={470} cy={120} r={10} />
      <Guide x1={200} y1={96} x2={140} y2={60} />
      <Lbl x={136} y={54} anchor="end" strong>
        Fibras de colágeno
      </Lbl>
      <Guide x1={206} y1={212} x2={110} y2={250} />
      <Lbl x={106} y={256} anchor="end">
        Fibroblasto
      </Lbl>
      <Guide x1={390} y1={226} x2={462} y2={208} />
      <Lbl x={466} y={204} anchor="start">
        Mastocito
      </Lbl>
      <Guide x1={500} y1={100} x2={550} y2={70} />
      <Lbl x={554} y={66} anchor="start" strong>
        Adipocito
      </Lbl>
    </Svg>
  );
}

/* 6 · Tejido cartilaginoso */
function TejidoCartilaginoso() {
  return (
    <Svg
      id="ud-cartilago"
      title="Cartílago hialino"
      desc="Condrocitos en lagunas, matriz territorial, pericondrio y grupos isógenos."
    >
      <path
        d="M140 96 q160 -30 320 0 q34 12 34 84 q0 72 -34 84 q-160 30 -320 0 q-34 -12 -34 -84 q0 -72 34 -84 Z"
        fill="var(--dg)"
        fillOpacity={0.07}
      />
      <path
        d="M140 96 q160 -30 320 0 q34 12 34 84 q0 72 -34 84 q-160 30 -320 0 q-34 -12 -34 -84 q0 -72 34 -84 Z"
        stroke="var(--dg)"
        strokeWidth={2.4}
      />
      <path d="M112 110 q-12 70 0 140" strokeWidth={5} strokeOpacity={0.55} />
      {[
        [240, 160],
        [330, 200],
        [410, 150],
        [290, 260],
        [390, 268],
      ].map(([x, y], i) => (
        <g key={i}>
          <circle cx={x} cy={y} r={24} fill="currentColor" fillOpacity={0.06} />
          <circle cx={x} cy={y} r={12} fill="var(--dg)" fillOpacity={0.3} />
          <circle
            cx={x - 6}
            cy={y - 4}
            r={5}
            fill="var(--dg)"
            fillOpacity={0.5}
            stroke="none"
          />
          <circle
            cx={x + 7}
            cy={y + 5}
            r={5}
            fill="var(--dg)"
            fillOpacity={0.5}
            stroke="none"
          />
        </g>
      ))}
      <Guide x1={112} y1={130} x2={60} y2={92} />
      <Lbl x={56} y={86} anchor="end" strong>
        Pericondrio
      </Lbl>
      <Guide x1={330} y1={176} x2={470} y2={80} />
      <Lbl x={474} y={76} anchor="start">
        Grupo isógeno
      </Lbl>
      <Guide x1={290} y1={284} x2={220} y2={318} />
      <Lbl x={216} y={324} anchor="end">
        Matriz territorial
      </Lbl>
    </Svg>
  );
}

/* 7 · Tejido óseo */
function TejidoOseo() {
  return (
    <Svg
      id="ud-oseo"
      title="Osteona del hueso compacto"
      desc="Conducto de Havers central con vasos, laminillas concéntricas y lagunas de osteocitos."
    >
      <circle cx={300} cy={180} r={118} fill="var(--dg)" fillOpacity={0.05} />
      {[34, 56, 78, 100].map((r, i) => (
        <circle
          key={r}
          cx={300}
          cy={180}
          r={r}
          strokeOpacity={0.65 - i * 0.1}
        />
      ))}
      <circle
        cx={300}
        cy={180}
        r={18}
        fill="var(--dg)"
        fillOpacity={0.25}
        stroke="var(--dg)"
        strokeWidth={2.2}
      />
      <path
        d="M292 180 h16 M300 172 v16"
        stroke="var(--dg)"
        strokeWidth={1.6}
      />
      {Array.from({ length: 10 }, (_, i) => {
        const a = (i / 10) * Math.PI * 2;
        const r1 = 44;
        const r2 = 92;
        return (
          <line
            key={i}
            x1={300 + Math.cos(a) * r1}
            y1={180 + Math.sin(a) * r1}
            x2={300 + Math.cos(a) * r2}
            y2={180 + Math.sin(a) * r2}
            strokeOpacity={0.4}
            strokeWidth={1.2}
          />
        );
      })}
      {Array.from({ length: 8 }, (_, i) => {
        const a = (i / 8) * Math.PI * 2 + 0.3;
        return (
          <ellipse
            key={i}
            cx={300 + Math.cos(a) * 66}
            cy={180 + Math.sin(a) * 66}
            rx={7}
            ry={4}
            fill="var(--dg)"
            fillOpacity={0.4}
            stroke="none"
            transform={`rotate(${(a * 180) / Math.PI} ${300 + Math.cos(a) * 66} ${180 + Math.sin(a) * 66})`}
          />
        );
      })}
      <path d="M418 180 h56" strokeWidth={6} strokeOpacity={0.4} />
      <Guide x1={300} y1={158} x2={300} y2={60} />
      <Lbl x={300} y={54} strong>
        Conducto de Havers
      </Lbl>
      <Guide x1={366} y1={240} x2={452} y2={290} />
      <Lbl x={456} y={296} anchor="start">
        Lagunas con osteocitos
      </Lbl>
      <Guide x1={396} y1={150} x2={470} y2={110} />
      <Lbl x={474} y={106} anchor="start">
        Laminillas concéntricas
      </Lbl>
      <Guide x1={450} y1={186} x2={520} y2={200} />
      <Lbl x={524} y={204} anchor="start">
        Conducto de Volkmann
      </Lbl>
    </Svg>
  );
}

/* 8 · Tejido muscular */
function TejidoMuscular() {
  return (
    <Svg
      id="ud-muscular"
      title="Sarcómero del músculo esquelético"
      desc="Discos Z, banda A de miosina, banda I de actina, zona H y tríada con túbulo T."
    >
      <path
        d="M120 100 h380 M120 180 h380"
        strokeOpacity={0.5}
        strokeDasharray="7 5"
      />
      <path
        d="M160 100 v80 M290 100 v80 M420 100 v80"
        stroke="var(--dg)"
        strokeWidth={3}
      />
      <path d="M220 140 h140" stroke="var(--dg)" strokeWidth={6} />
      {Array.from({ length: 7 }, (_, i) => (
        <g key={i}>
          <path
            d={`M${196 + i * 7} 120 v40 M${196 + i * 7} 120 v40`}
            strokeWidth={2}
            strokeOpacity={0.7}
          />
          <path
            d={`M${196 + i * 7} 160 v40 M${196 + i * 7} 160 v40`}
            strokeWidth={2}
            strokeOpacity={0.7}
          />
        </g>
      ))}
      {Array.from({ length: 14 }, (_, i) => (
        <path
          key={i}
          d={`M${180 + i * 14} 140 q4 -8 8 0 q-4 8 -8 0`}
          strokeWidth={1.6}
          strokeOpacity={0.55}
        />
      ))}
      <path d="M250 220 q20 -26 40 0" strokeOpacity={0.7} />
      <circle cx={270} cy={236} r={9} fill="var(--dg)" fillOpacity={0.2} />
      <Lbl x={160} y={88} strong size={11}>
        Z
      </Lbl>
      <Lbl x={290} y={88} strong size={11}>
        Z
      </Lbl>
      <Lbl x={225} y={120}>
        banda I
      </Lbl>
      <Lbl x={290} y={118}>
        banda A
      </Lbl>
      <Lbl x={355} y={120}>
        zona H
      </Lbl>
      <Guide x1={270} y1={236} x2={420} y2={296} />
      <Lbl x={424} y={302} anchor="start">
        Tríada: túbulo T + 2 cisternas
      </Lbl>
      <Lbl x={310} y={330}>
        Contracción: los discos Z se acercan, la banda I y la H se estrechan,
      </Lbl>
      <Lbl x={310} y={346}>
        la banda A se mantiene (deslizamiento de actina sobre miosina).
      </Lbl>
    </Svg>
  );
}

/* 9 · Neurona y sinapsis */
function NeuronaSinapsis() {
  return (
    <Svg
      id="ud-neurona"
      title="Neurona y sinapsis"
      desc="Neurona con dendritas, soma, axón mielinizado y botón terminal con hendidura sináptica."
    >
      <path d="M160 140 q-34 -26 -66 -22 M160 176 q-40 -8 -70 10 M162 204 q-30 16 -46 44" />
      <circle
        cx={186}
        cy={176}
        r={30}
        fill="var(--dg)"
        fillOpacity={0.16}
        stroke="var(--dg)"
        strokeWidth={2.4}
      />
      <circle
        cx={186}
        cy={176}
        r={7}
        fill="var(--dg)"
        fillOpacity={0.4}
        stroke="none"
      />
      <path d="M216 176 h200" strokeWidth={2.6} />
      {[236, 288, 340].map((x) => (
        <rect
          key={x}
          x={x}
          y={164}
          width={44}
          height={24}
          rx={11}
          fill="var(--dg)"
          fillOpacity={0.16}
          stroke="var(--dg)"
        />
      ))}
      <path d="M416 176 q26 -18 44 -10 M416 176 q28 2 46 12" />
      <circle cx={466} cy={164} r={5} fill="var(--dg)" stroke="none" />
      <circle cx={470} cy={192} r={5} fill="var(--dg)" stroke="none" />
      <path
        d="M484 156 q36 -30 64 -18 M484 200 q36 30 62 18"
        strokeOpacity={0.55}
      />
      <ellipse
        cx={500}
        cy={178}
        rx={20}
        ry={40}
        fill="currentColor"
        fillOpacity={0.05}
      />
      <Lbl x={186} y={132} strong>
        Soma
      </Lbl>
      <Guide x1={108} y1={124} x2={70} y2={88} />
      <Lbl x={66} y={82} anchor="end">
        Dendritas
      </Lbl>
      <Guide x1={310} y1={160} x2={310} y2={108} />
      <Lbl x={310} y={102}>
        Vaina de mielina
      </Lbl>
      <Guide x1={500} y1={140} x2={540} y2={96} />
      <Lbl x={544} y={92} anchor="start" strong>
        Sinapsis
      </Lbl>
      <Lbl x={310} y={286}>
        Hendidura sináptica: el impulso se convierte en señal química
      </Lbl>
      <Lbl x={310} y={304}>
        (neurotransmisor → receptor en la neurona siguiente).
      </Lbl>
    </Svg>
  );
}

/* 10 · Neuroglía y mielina */
function NeurogliaMielina() {
  return (
    <Svg
      id="ud-glía"
      title="Neuroglía y mielina"
      desc="Oligodendrocito mielinizando varios axones en el SNC y célula de Schwann en el SNP."
    >
      <g transform="translate(180 150)">
        <circle
          cx={0}
          cy={0}
          r={30}
          fill="var(--dg)"
          fillOpacity={0.18}
          stroke="var(--dg)"
          strokeWidth={2.4}
        />
        <circle cx={0} cy={0} r={7} fill="var(--dg)" stroke="none" />
        <path
          d="M26 -14 q40 -18 62 -2 M26 14 q40 18 62 2 M20 26 q28 30 58 34"
          strokeWidth={3}
        />
        <path d="M88 -8 q18 0 34 0 M88 8 q18 0 34 0" strokeOpacity={0.5} />
        <path d="M88 60 q18 0 34 0" strokeOpacity={0.5} />
      </g>
      <g transform="translate(450 190)">
        <circle
          cx={0}
          cy={0}
          r={26}
          fill="var(--dg)"
          fillOpacity={0.14}
          stroke="var(--dg)"
        />
        <circle cx={0} cy={0} r={6} fill="var(--dg)" stroke="none" />
        <path d="M22 0 h30" strokeWidth={3} />
        <ellipse
          cx={70}
          cy={0}
          rx={30}
          ry={14}
          fill="none"
          stroke="var(--dg)"
          strokeWidth={2}
        />
        <path d="M100 0 h24" strokeWidth={3} />
        <ellipse
          cx={140}
          cy={0}
          rx={24}
          ry={12}
          stroke="var(--dg)"
          strokeWidth={2}
          strokeOpacity={0.6}
        />
      </g>
      <g transform="translate(120 290)">
        <path
          d="M0 0 l20 -14 l18 8 l-14 16 l-20 6 Z"
          fill="currentColor"
          fillOpacity={0.06}
        />
        <path d="M0 0 q-12 -12 -26 -10 M0 0 q-14 8 -26 18" />
      </g>
      <Lbl x={180} y={100} strong>
        Oligodendrocito
      </Lbl>
      <Lbl x={180} y={118}>
        mieliniza varios axones (SNC)
      </Lbl>
      <Guide x1={520} y1={190} x2={556} y2={140} />
      <Lbl x={560} y={136} anchor="start" strong>
        Schwann
      </Lbl>
      <Lbl x={560} y={152} anchor="start">
        un segmento, un axón (SNP)
      </Lbl>
      <Guide x1={120} y1={290} x2={70} y2={330} />
      <Lbl x={66} y={336} anchor="end">
        Astrocito
      </Lbl>
      <Lbl x={420} y={330}>
        Nodos de Ranvier entre segmentos
      </Lbl>
    </Svg>
  );
}

/* 11 · SNC, meninges y LCR */
function SncMeninges() {
  return (
    <Svg
      id="ud-snc"
      title="Meninges y líquido cefalorraquídeo"
      desc="Corte de cráneo y encéfalo con duramadre, aracnoides, piamadre, ventrículo y plexo coroideo."
    >
      <path
        d="M110 120 q210 -90 420 0 v40 q-210 -80 -420 0 Z"
        fill="var(--dg)"
        fillOpacity={0.16}
        stroke="var(--dg)"
        strokeWidth={2.4}
      />
      <path
        d="M110 160 q210 -80 420 0 v26 q-210 -76 -420 0 Z"
        fill="currentColor"
        fillOpacity={0.05}
      />
      <path d="M110 186 q210 -76 420 0" strokeDasharray="6 4" />
      <path
        d="M150 214 q170 -52 340 0 q-24 76 -170 88 q-146 -12 -170 -88 Z"
        fill="var(--dg)"
        fillOpacity={0.1}
        stroke="var(--dg)"
        strokeWidth={2.2}
      />
      <path d="M150 214 q170 -52 340 0" strokeOpacity={0.6} />
      <g transform="translate(320 250)">
        <ellipse
          cx={0}
          cy={0}
          rx={26}
          ry={14}
          fill="currentColor"
          fillOpacity={0.07}
        />
        <path d="M-18 0 q9 -12 18 0 q9 12 18 0" stroke="var(--dg)" />
        <path d="M22 -6 q20 -10 34 2" stroke="var(--dg)" strokeOpacity={0.6} />
      </g>
      <Guide x1={220} y1={130} x2={160} y2={80} />
      <Lbl x={156} y={74} anchor="end" strong>
        Duramadre
      </Lbl>
      <Guide x1={250} y1={158} x2={470} y2={92} />
      <Lbl x={474} y={88} anchor="start">
        Aracnoides
      </Lbl>
      <Guide x1={250} y1={196} x2={470} y2={150} />
      <Lbl x={474} y={146} anchor="start">
        Piamadre
      </Lbl>
      <Guide x1={330} y1={252} x2={470} y2={222} />
      <Lbl x={474} y={218} anchor="start">
        Ventrículo con LCR
      </Lbl>
      <Guide x1={348} y1={246} x2={430} y2={300} />
      <Lbl x={434} y={306} anchor="start" strong>
        Plexo coroideo
      </Lbl>
      <Lbl x={320} y={340}>
        El LCR (producido por el plexo coroideo) flota al encéfalo y a la
        médula:
      </Lbl>
      <Lbl x={320} y={356} size={11}>
        protección mecánica, transporte de nutrientes y eliminación de desechos.
      </Lbl>
    </Svg>
  );
}

/* 12 · Nervio periférico y regeneración */
function NervioPeriférico() {
  return (
    <Svg
      id="ud-nervio"
      title="Nervio periférico y regeneración"
      desc="Corte de un nervio con epineurio, perineurio, endoneurio, axones y banda de Büngner."
    >
      <circle
        cx={300}
        cy={180}
        r={118}
        fill="var(--dg)"
        fillOpacity={0.05}
        stroke="var(--dg)"
        strokeWidth={2.4}
      />
      <circle cx={300} cy={180} r={104} strokeOpacity={0.6} />
      {[
        [262, 152],
        [334, 148],
        [358, 206],
        [252, 214],
        [306, 184],
      ].map(([x, y], i) => (
        <g key={i}>
          <circle cx={x} cy={y} r={22} />
          <circle
            cx={x}
            cy={y}
            r={8}
            fill="var(--dg)"
            fillOpacity={0.3}
            stroke="var(--dg)"
          />
        </g>
      ))}
      <path
        d="M440 150 q40 -10 62 6 M440 200 q40 10 60 -4"
        strokeOpacity={0.55}
      />
      <path d="M510 156 q10 0 12 14 q2 18 -6 28" strokeDasharray="6 4" />
      <Guide x1={300} y1={62} x2={300} y2={30} />
      <Lbl x={300} y={24} strong>
        Epineurio
      </Lbl>
      <Guide x1={404} y1={180} x2={470} y2={120} />
      <Lbl x={474} y={116} anchor="start">
        Perineurio
      </Lbl>
      <Guide x1={226} y1={180} x2={150} y2={120} />
      <Lbl x={146} y={114} anchor="end">
        Endoneurio
      </Lbl>
      <Guide x1={306} y1={190} x2={250} y2={300} />
      <Lbl x={246} y={306} anchor="end" strong>
        Axón mielinizado
      </Lbl>
      <Guide x1={512} y1={184} x2={560} y2={240} />
      <Lbl x={564} y={246} anchor="start">
        Banda de Büngner (regeneración)
      </Lbl>
    </Svg>
  );
}

/* 13 · Tejido sanguíneo y hematopoyesis */
function TejidoSanguineo() {
  return (
    <Svg
      id="ud-sangre"
      title="Hematopoyesis en médula ósea"
      desc="Célula madre hematopoyética dando eritrocitos, plaquetas y leucocitos; frotis con eritrocitos."
    >
      <circle
        cx={250}
        cy={190}
        r={34}
        fill="var(--dg)"
        fillOpacity={0.2}
        stroke="var(--dg)"
        strokeWidth={2.4}
      />
      <circle cx={250} cy={190} r={10} fill="var(--dg)" stroke="none" />
      <path
        d="M282 170 q60 -40 120 -46 M284 190 q66 0 128 8 M282 210 q58 40 118 48"
        strokeWidth={2.6}
      />
      <g transform="translate(440 120)">
        <circle cx={0} cy={0} r={22} fill="var(--dg)" fillOpacity={0.14} />
        <circle
          cx={0}
          cy={0}
          r={7}
          fill="var(--dg)"
          fillOpacity={0.4}
          stroke="none"
        />
      </g>
      <g transform="translate(460 198)">
        <ellipse
          cx={0}
          cy={0}
          rx={20}
          ry={13}
          fill="var(--dg)"
          fillOpacity={0.2}
          stroke="var(--dg)"
        />
        <path d="M-8 -3 q8 6 16 0" strokeOpacity={0.5} />
      </g>
      <g transform="translate(440 268)">
        <circle cx={0} cy={0} r={20} />
        <circle cx={-8} cy={-4} r={7} fill="var(--dg)" fillOpacity={0.2} />
        <circle cx={6} cy={2} r={7} fill="var(--dg)" fillOpacity={0.2} />
        <circle cx={0} cy={8} r={6} fill="var(--dg)" fillOpacity={0.2} />
      </g>
      <Guide x1={250} y1={156} x2={250} y2={92} />
      <Lbl x={250} y={86} strong>
        Célula madre hematopoyética
      </Lbl>
      <Lbl x={500} y={118} anchor="start">
        Eritrocito
      </Lbl>
      <Lbl x={492} y={182} anchor="start">
        Plaqueta
      </Lbl>
      <Lbl x={472} y={272} anchor="start">
        Leuocito
      </Lbl>
      <Lbl x={230} y={330}>
        Médula ósea roja: produce todas las células de la sangre
      </Lbl>
      <Lbl x={230} y={348} size={11}>
        (eritropoyesis, granulopoyesis, linfopoyesis y megacariopoyesis).
      </Lbl>
    </Svg>
  );
}

/* 14 · Órganos linfoides */
function OrganosLinfoides() {
  return (
    <Svg
      id="ud-linfoide"
      title="Ganglio linfático"
      desc="Cápsula, seno subcapsular, folículos B corticales, paracorteza T con vénulas de endotelio alto y médula."
    >
      <ellipse
        cx={300}
        cy={180}
        rx={130}
        ry={100}
        fill="var(--dg)"
        fillOpacity={0.05}
        stroke="var(--dg)"
        strokeWidth={2.4}
      />
      <ellipse
        cx={300}
        cy={180}
        rx={116}
        ry={86}
        strokeOpacity={0.5}
        strokeDasharray="6 4"
      />
      {[
        [236, 140],
        [330, 128],
        [250, 220],
        [360, 196],
      ].map(([x, y], i) => (
        <g key={i}>
          <circle cx={x} cy={y} r={26} fill="var(--dg)" fillOpacity={0.12} />
          <circle
            cx={x}
            cy={y}
            r={12}
            fill="var(--dg)"
            fillOpacity={0.18}
            strokeOpacity={0.6}
          />
        </g>
      ))}
      <path
        d="M300 214 q34 10 40 38 M300 230 q-30 18 -26 42"
        strokeOpacity={0.5}
      />
      <path d="M320 260 q10 12 4 26" stroke="var(--dg)" strokeWidth={3} />
      <path d="M120 120 q60 -40 120 -40" strokeOpacity={0.5} />
      <path d="M420 250 q40 20 60 14" strokeOpacity={0.5} />
      <Guide x1={300} y1={80} x2={300} y2={40} />
      <Lbl x={300} y={34} strong>
        Cápsula + seno subcapsular
      </Lbl>
      <Guide x1={226} y1={122} x2={150} y2={84} />
      <Lbl x={146} y={78} anchor="end">
        Folículos B
      </Lbl>
      <Guide x1={356} y1={150} x2={470} y2={110} />
      <Lbl x={474} y={106} anchor="start">
        Paracorteza (T)
      </Lbl>
      <Guide x1={324} y1={262} x2={420} y2={300} />
      <Lbl x={424} y={306} anchor="start">
        Médula (cordones y senos)
      </Lbl>
      <Guide x1={340} y1={200} x2={470} y2={190} />
      <Lbl x={474} y={194} anchor="start" strong>
        HEV: entrada de linfocitos
      </Lbl>
      <Lbl x={300} y={330}>
        La linfa entra por aferentes → seno subcapsular → senos → sale por el
        hilio.
      </Lbl>
    </Svg>
  );
}

/* 15 · Sistema cardiovascular */
function CardiovascularUnidad() {
  return (
    <Svg
      id="ud-cardio"
      title="Corazón y tipos de vasos"
      desc="Corazón esquemático, arteria de pared gruesa, vena de pared fina y capilar de una capa."
    >
      <path
        d="M270 210 C226 176 204 154 204 124 C204 96 224 78 246 78 C256 78 264 86 266 94 C268 86 276 78 286 78 C308 78 328 96 328 124 C328 154 306 176 270 210 Z"
        fill="var(--dg)"
        fillOpacity={0.14}
        stroke="var(--dg)"
        strokeWidth={2.4}
      />
      <path d="M266 96 v76 M226 132 h80" strokeOpacity={0.45} />
      <g transform="translate(430 110)">
        <circle cx={0} cy={0} r={40} stroke="var(--dg)" strokeWidth={3} />
        <circle cx={0} cy={0} r={28} strokeOpacity={0.7} />
        <circle
          cx={0}
          cy={0}
          r={14}
          strokeOpacity={0.5}
          fill="currentColor"
          fillOpacity={0.06}
        />
      </g>
      <g transform="translate(430 230)">
        <circle cx={0} cy={0} r={40} strokeOpacity={0.8} />
        <circle
          cx={0}
          cy={0}
          r={18}
          strokeOpacity={0.5}
          fill="currentColor"
          fillOpacity={0.08}
        />
      </g>
      <path
        d="M520 300 q24 -10 24 10 q0 18 -24 12 M544 310 q20 6 46 0"
        strokeWidth={2.6}
      />
      <Lbl x={270} y={238} strong>
        Corazón
      </Lbl>
      <Lbl x={430} y={56} strong>
        Arteria
      </Lbl>
      <Lbl x={430} y={296}>
        Vena
      </Lbl>
      <Lbl x={556} y={330} anchor="end">
        Capilar
      </Lbl>
      <Lbl x={270} y={262} size={11}>
        Arteria: pared gruesa, elástica · Vena: pared fina, válvulas
      </Lbl>
      <Lbl x={270} y={278} size={11}>
        Capilar: una capa de endotelio (intercambio).
      </Lbl>
    </Svg>
  );
}

/* 16 · Sistema respiratorio */
function RespiratorioUnidad() {
  return (
    <Svg
      id="ud-resp"
      title="De la vía aérea al alvéolo"
      desc="Epitelio respiratorio ciliado, bronquiolo con célula de Club y alvéolo con capilar y neumocitos."
    >
      <path d="M90 96 h170 v26 h-170 Z" fill="var(--dg)" fillOpacity={0.12} />
      <path
        d="M100 96 v-12 M126 96 v-12 M152 96 v-12 M178 96 v-12 M204 96 v-12 M230 96 v-12"
        strokeOpacity={0.6}
      />
      <circle
        cx={112}
        cy={112}
        r={6}
        fill="var(--dg)"
        fillOpacity={0.3}
        stroke="none"
      />
      <circle
        cx={166}
        cy={112}
        r={6}
        fill="var(--dg)"
        fillOpacity={0.3}
        stroke="none"
      />
      <path
        d="M330 96 q-36 26 0 52 q36 26 0 52 q-36 26 0 52"
        strokeWidth={3}
        fill="var(--dg)"
        fillOpacity={0.05}
      />
      <circle cx={322} cy={150} r={10} fill="var(--dg)" fillOpacity={0.2} />
      <circle cx={322} cy={204} r={10} fill="var(--dg)" fillOpacity={0.2} />
      <g transform="translate(500 190)">
        <path
          d="M0 -58 q52 14 46 62 q-6 40 -46 46 q-40 -6 -46 -46 q-6 -48 46 -62 Z"
          fill="var(--dg)"
          fillOpacity={0.1}
          stroke="var(--dg)"
          strokeWidth={2.2}
        />
        <path
          d="M-32 -30 q10 20 4 58 M30 -26 q-12 22 -4 54"
          strokeOpacity={0.5}
        />
        <path d="M-74 20 q74 26 148 0" stroke="var(--dg)" strokeWidth={4} />
        <circle cx={-18} cy={14} r={4} fill="currentColor" stroke="none" />
        <circle cx={18} cy={18} r={4} fill="currentColor" stroke="none" />
      </g>
      <Guide x1={175} y1={90} x2={175} y2={52} />
      <Lbl x={175} y={46} strong>
        Epitelio ciliado + caliciformes
      </Lbl>
      <Guide x1={322} y1={150} x2={240} y2={62} />
      <Lbl x={236} y={56} anchor="end">
        Célula de Club
      </Lbl>
      <Guide x1={500} y1={120} x2={480} y2={60} />
      <Lbl x={476} y={54} anchor="end" strong>
        Alvéolo
      </Lbl>
      <Guide x1={520} y1={210} x2={560} y2={262} />
      <Lbl x={564} y={268} anchor="start">
        Capilar
      </Lbl>
      <Lbl x={200} y={300} size={11}>
        La barrera hematogaseosa: neumocito tipo I + lámina basal + endotelio
        del capilar.
      </Lbl>
    </Svg>
  );
}

/* 17 · Sistema urinario */
function UrinarioUnidad() {
  return (
    <Svg
      id="ud-urinario"
      title="Riñón y nefrona"
      desc="Riñón con corteza y médula, nefrona con glomérulo, asa de Henle y conducto colector."
    >
      <path
        d="M170 240 q-50 -38 -38 -92 q10 -48 54 -58 q50 -12 76 20 q24 30 10 72 q-12 40 -48 50 q-30 10 -54 8 Z"
        fill="var(--dg)"
        fillOpacity={0.1}
        stroke="var(--dg)"
        strokeWidth={2.4}
      />
      <path d="M182 130 q38 26 26 64 q-8 28 -32 40" strokeOpacity={0.55} />
      <path d="M224 128 q-8 40 10 66" strokeOpacity={0.45} />
      <path d="M216 226 q22 16 44 10 l8 48" />
      <g transform="translate(430 140)">
        <circle
          cx={0}
          cy={0}
          r={20}
          fill="var(--dg)"
          fillOpacity={0.18}
          stroke="var(--dg)"
        />
        <path
          d="M-10 -4 q10 -10 20 0 q8 8 0 16 q-10 8 -20 0"
          stroke="var(--dg)"
        />
        <path d="M18 4 q26 4 22 26 q-4 18 -24 20 l-2 44 q0 16 14 18 l0 30" />
        <path d="M16 12 q-26 8 -30 30 l0 40" strokeOpacity={0.55} />
      </g>
      <Guide x1={170} y1={120} x2={100} y2={80} />
      <Lbl x={96} y={74} anchor="end">
        Corteza
      </Lbl>
      <Guide x1={240} y1={210} x2={330} y2={240} />
      <Lbl x={334} y={246} anchor="start">
        Médula
      </Lbl>
      <Guide x1={430} y1={116} x2={430} y2={70} />
      <Lbl x={430} y={64} strong>
        Glomérulo
      </Lbl>
      <Guide x1={452} y1={230} x2={510} y2={272} />
      <Lbl x={514} y={278} anchor="start">
        Asa de Henle
      </Lbl>
      <Guide x1={446} y1={290} x2={446} y2={330} />
      <Lbl x={446} y={346}>
        Conducto colector (ADH)
      </Lbl>
    </Svg>
  );
}

/* 18 · Sistema endocrino */
function EndocrinoUnidad() {
  return (
    <Svg
      id="ud-endo"
      title="Glándulas endocrinas"
      desc="Hipófisis, folículo tiroideo con coloide, zonas de la suprarrenal e islote pancreático."
    >
      <g transform="translate(140 120)">
        <circle cx={0} cy={0} r={34} fill="currentColor" fillOpacity={0.04} />
        <circle
          cx={-8}
          cy={-6}
          r={12}
          fill="var(--dg)"
          fillOpacity={0.2}
          stroke="var(--dg)"
        />
        <circle
          cx={12}
          cy={10}
          r={8}
          fill="var(--dg)"
          fillOpacity={0.14}
          stroke="var(--dg)"
        />
        <path d="M0 42 v26" stroke="var(--dg)" strokeDasharray="5 4" />
      </g>
      <g transform="translate(330 110)">
        <circle cx={0} cy={0} r={16} fill="var(--dg)" fillOpacity={0.3} />
        <circle cx={0} cy={0} r={34} fill="none" stroke="var(--dg)" />
        <circle cx={0} cy={0} r={48} strokeOpacity={0.5} />
        <circle cx={62} cy={6} r={22} fill="var(--dg)" fillOpacity={0.12} />
        <circle cx={62} cy={6} r={10} fill="var(--dg)" fillOpacity={0.3} />
      </g>
      <g transform="translate(150 270)">
        <path
          d="M-40 -20 q-20 20 -6 44 q14 22 46 18 q30 -4 34 -24 q4 -22 -18 -34 q-28 -14 -56 -4 Z"
          fill="var(--dg)"
          fillOpacity={0.1}
          stroke="var(--dg)"
          strokeWidth={2.2}
        />
        <path d="M-40 -20 q30 10 40 34" strokeOpacity={0.55} />
        <path d="M0 -12 q-14 14 -4 32 M14 0 q-8 12 0 26" strokeOpacity={0.45} />
        <path d="M-30 44 q20 14 44 4" />
      </g>
      <g transform="translate(390 280)">
        <ellipse
          cx={0}
          cy={0}
          rx={46}
          ry={26}
          fill="var(--dg)"
          fillOpacity={0.08}
          stroke="var(--dg)"
        />
        <circle cx={-16} cy={-2} r={7} fill="var(--dg)" fillOpacity={0.35} />
        <circle cx={8} cy={6} r={6} fill="var(--dg)" fillOpacity={0.25} />
        <circle cx={20} cy={-6} r={5} strokeOpacity={0.6} />
      </g>
      <Lbl x={140} y={62} strong>
        Hipófisis
      </Lbl>
      <Lbl x={330} y={44} strong>
        Tiroides (coloidal)
      </Lbl>
      <Lbl x={150} y={232} strong>
        Suprarrenal
      </Lbl>
      <Lbl x={150} y={256} size={10}>
        SALT · SUGAR · SEX
      </Lbl>
      <Lbl x={390} y={240} strong>
        Islote de Langerhans
      </Lbl>
      <Lbl x={390} y={324} size={11}>
        beta = insulina · alfa = glucagón · delta = somatostatina
      </Lbl>
    </Svg>
  );
}

/* 19 · Ojo y visión */
function OjoVision() {
  return (
    <Svg
      id="ud-ojo"
      title="Ojo y capas de la retina"
      desc="Ojo con córnea, cristalino, retina y nervio óptico; a la derecha, las capas retinianas simplificadas."
    >
      <circle cx={200} cy={170} r={104} fill="var(--dg)" fillOpacity={0.06} />
      <path
        d="M200 66 a104 104 0 0 1 0 208"
        stroke="var(--dg)"
        strokeWidth={6}
        strokeOpacity={0.6}
      />
      <path d="M200 84 a86 86 0 0 1 0 172" strokeOpacity={0.4} />
      <ellipse
        cx={132}
        cy={170}
        rx={18}
        ry={46}
        fill="var(--dg)"
        fillOpacity={0.18}
        stroke="var(--dg)"
        strokeWidth={2.2}
      />
      <path d="M106 96 q-6 36 2 68 M106 244 q-6 -36 2 -68" strokeWidth={5} />
      <path d="M86 116 q-22 54 0 108" strokeWidth={3} />
      <path d="M304 158 q52 -6 88 12 M304 182 q52 6 88 -12" strokeWidth={3} />
      <g transform="translate(470 170)">
        {[0, 1, 2, 3, 4, 5, 6].map((i) => (
          <path
            key={i}
            d={`M-56 ${-30 + i * 10} h112`}
            strokeOpacity={0.7 - i * 0.07}
            strokeWidth={i === 6 ? 3 : 1.6}
          />
        ))}
        <circle cx={34} cy={-30} r={4} fill="var(--dg)" stroke="none" />
        <circle cx={-30} cy={10} r={4} fill="var(--dg)" stroke="none" />
      </g>
      <Guide x1={94} y1={140} x2={44} y2={110} />
      <Lbl x={40} y={104} anchor="end" strong>
        Córnea
      </Lbl>
      <Guide x1={134} y1={220} x2={150} y2={300} />
      <Lbl x={150} y={316}>
        Cristalino
      </Lbl>
      <Guide x1={290} y1={100} x2={420} y2={64} />
      <Lbl x={424} y={60} anchor="start" strong>
        Retina
      </Lbl>
      <Guide x1={420} y1={190} x2={520} y2={230} />
      <Lbl x={524} y={236} anchor="start">
        Nervio óptico
      </Lbl>
      <Lbl x={470} y={270} strong size={11}>
        Capas retinianas (simplificado)
      </Lbl>
      <Lbl x={470} y={286} size={10}>
        arriba: gangliones y bipolares · abajo: fotorreceptores · fondo:
        epitelio pigmentado
      </Lbl>
    </Svg>
  );
}

/* 20 · Cavidad oral y gusto */
function CavidadOral() {
  return (
    <Svg
      id="ud-oral"
      title="Diente y corpúsculo gustativo"
      desc="Corte de diente con esmalte y dentina, y papila lingual con corpúsculo gustativo."
    >
      <g transform="translate(170 180)">
        <path
          d="M-50 -60 q50 -26 100 0 l0 60 q-30 90 -50 130 q-20 -40 -50 -130 Z"
          fill="var(--dg)"
          fillOpacity={0.08}
          stroke="var(--dg)"
          strokeWidth={2.2}
        />
        <path
          d="M-34 -52 q34 -16 68 0 l0 46 q-22 70 -34 100 q-12 -30 -34 -100 Z"
          fill="currentColor"
          fillOpacity={0.06}
        />
        <path
          d="M-20 -20 q20 20 40 0 M-20 20 q20 20 40 0"
          strokeOpacity={0.5}
        />
        <path d="M-6 84 q6 18 12 0" strokeOpacity={0.5} />
      </g>
      <g transform="translate(470 150)">
        <path
          d="M0 10 q-34 -10 -38 -46 q-4 -34 24 -52 q30 -18 58 4 q24 22 16 54 q-8 32 -60 40 Z"
          fill="var(--dg)"
          fillOpacity={0.06}
        />
        <ellipse
          cx={10}
          cy={-46}
          rx={22}
          ry={34}
          fill="currentColor"
          fillOpacity={0.06}
          stroke="var(--dg)"
        />
        <path d="M10 -78 v10" stroke="var(--dg)" />
        <path d="M0 -40 q10 -8 20 0 M0 -28 q10 -8 20 0" strokeOpacity={0.55} />
        <path d="M0 -10 q10 6 20 0" stroke="var(--dg)" strokeWidth={2.6} />
        <path d="M-36 -52 q-30 -6 -46 -22" strokeOpacity={0.55} />
      </g>
      <Guide x1={136} y1={120} x2={80} y2={72} />
      <Lbl x={76} y={66} anchor="end" strong>
        Esmalte
      </Lbl>
      <Guide x1={150} y1={180} x2={70} y2={210} />
      <Lbl x={66} y={216} anchor="end">
        Dentina
      </Lbl>
      <Guide x1={180} y1={278} x2={150} y2={318} />
      <Lbl x={146} y={334} anchor="end">
        Pulpa (odontoblastos)
      </Lbl>
      <Guide x1={498} y1={66} x2={548} y2={30} />
      <Lbl x={552} y={26} anchor="start" strong>
        Corpúsculo gustativo
      </Lbl>
      <Guide x1={440} y1={56} x2={400} y2={20} />
      <Lbl x={396} y={16} anchor="end">
        Papila caliciforme
      </Lbl>
      <Lbl x={320} y={330}>
        Ameloblastos forman el esmalte (no se regenera); odontoblastos la
        dentina (sí se deposita).
      </Lbl>
    </Svg>
  );
}

/* 21 · Esófago y estómago */
function EsofagoEstomago() {
  return (
    <Svg
      id="ud-esofago"
      title="Esófago y glándula gástrica"
      desc="Epitelio esofágico estratificado no queratinizado y glándula fúndica con células parietales y principales."
    >
      <g transform="translate(150 170)">
        <path
          d="M-60 -90 q60 -24 120 0 l0 180 q-60 24 -120 0 Z"
          fill="var(--dg)"
          fillOpacity={0.06}
        />
        <path d="M-60 -90 q60 -24 120 0" strokeWidth={3} />
        <path
          d="M-40 -74 v160 M-20 -80 v172 M0 -82 v176 M20 -80 v172 M40 -74 v160"
          strokeOpacity={0.4}
        />
        <circle cx={-30} cy={-50} r={4} />
        <circle cx={-10} cy={-40} r={4} />
        <circle cx={10} cy={-52} r={4} />
        <circle cx={30} cy={-38} r={4} />
        <circle cx={-20} cy={-10} r={4} />
        <circle cx={20} cy={-6} r={4} />
      </g>
      <g transform="translate(430 170)">
        <path
          d="M0 96 v-80 q0 -34 30 -38 q30 4 30 38 v80"
          fill="var(--dg)"
          fillOpacity={0.05}
          stroke="var(--dg)"
          strokeWidth={2.2}
        />
        <path d="M30 58 v-30" strokeOpacity={0.5} />
        <circle
          cx={30}
          cy={20}
          r={11}
          fill="var(--dg)"
          fillOpacity={0.25}
          stroke="var(--dg)"
        />
        <circle cx={22} cy={66} r={9} strokeOpacity={0.8} />
        <circle cx={38} cy={72} r={9} strokeOpacity={0.8} />
        <path d="M14 96 h32" strokeOpacity={0.6} />
        <circle
          cx={30}
          cy={-56}
          r={7}
          fill="var(--dg)"
          fillOpacity={0.3}
          stroke="none"
        />
      </g>
      <Lbl x={150} y={54} strong>
        Esófago
      </Lbl>
      <Lbl x={150} y={74} size={11}>
        plano estratificado no queratinizado
      </Lbl>
      <Guide x1={460} y1={190} x2={540} y2={222} />
      <Lbl x={544} y={228} anchor="start">
        Célula parietal (HCl)
      </Lbl>
      <Guide x1={452} y1={236} x2={540} y2={272} />
      <Lbl x={544} y={278} anchor="start">
        Célula principal (pepsinógeno)
      </Lbl>
      <Guide x1={458} y1={96} x2={470} y2={44} />
      <Lbl x={474} y={40} anchor="start" strong>
        Glándula fúndica
      </Lbl>
      <Lbl x={320} y={330} size={11}>
        El moco + bicarbonato protege la mucosa del pH 1–2.
      </Lbl>
    </Svg>
  );
}

/* 22 · Intestino */
function IntestinoUnidad() {
  return (
    <Svg
      id="ud-intestino"
      title="Vellosidad, cripta y colon"
      desc="Vellosidad con enterocitos y caliciformes, cripta con Paneth y corte de colon con criptas rectas."
    >
      <g transform="translate(150 190)">
        <path
          d="M-70 20 q70 -110 140 0"
          fill="var(--dg)"
          fillOpacity={0.08}
          stroke="var(--dg)"
          strokeWidth={2.4}
        />
        <path d="M-70 20 v70 q70 30 140 0 v-70" strokeOpacity={0.6} />
        <path d="M-40 30 q40 -64 80 0" strokeOpacity={0.5} />
        <path
          d="M0 -18 v84"
          stroke="var(--dg)"
          strokeOpacity={0.6}
          strokeDasharray="4 4"
        />
        <path
          d="M-60 34 q8 -10 16 0 M-30 10 q8 -10 16 0 M0 4 q8 -10 16 0 M30 10 q8 -10 16 0 M60 34 q8 -10 16 0"
          strokeOpacity={0.7}
        />
        <circle
          cx={-48}
          cy={44}
          r={4}
          fill="var(--dg)"
          fillOpacity={0.5}
          stroke="none"
        />
        <circle
          cx={-18}
          cy={20}
          r={4}
          fill="var(--dg)"
          fillOpacity={0.5}
          stroke="none"
        />
        <circle
          cx={12}
          cy={14}
          r={4}
          fill="var(--dg)"
          fillOpacity={0.5}
          stroke="none"
        />
        <circle
          cx={42}
          cy={20}
          r={4}
          fill="var(--dg)"
          fillOpacity={0.5}
          stroke="none"
        />
        <path d="M-24 92 q24 16 48 0" strokeOpacity={0.5} />
      </g>
      <g transform="translate(430 150)">
        <path
          d="M-88 -60 q88 -26 176 0 v150 q-88 26 -176 0 Z"
          fill="currentColor"
          fillOpacity={0.04}
          stroke="var(--dg)"
          strokeWidth={2.2}
        />
        {[-64, -32, 0, 32, 64].map((x) => (
          <g key={x}>
            <path d={`M${x} -52 v140`} strokeOpacity={0.55} />
            <circle
              cx={x}
              cy={-20}
              r={7}
              fill="var(--dg)"
              fillOpacity={0.3}
              stroke="none"
            />
            <circle
              cx={x}
              cy={20}
              r={7}
              fill="var(--dg)"
              fillOpacity={0.3}
              stroke="none"
            />
            <circle
              cx={x}
              cy={60}
              r={7}
              fill="var(--dg)"
              fillOpacity={0.3}
              stroke="none"
            />
          </g>
        ))}
        <path d="M-88 60 q88 20 176 0" strokeOpacity={0.4} />
      </g>
      <Guide x1={150} y1={70} x2={150} y2={36} />
      <Lbl x={150} y={30} strong>
        Vellosidad (delgado)
      </Lbl>
      <Guide x1={96} y1={300} x2={60} y2={330} />
      <Lbl x={56} y={344} anchor="end">
        Cripta con Paneth
      </Lbl>
      <Guide x1={430} y1={40} x2={430} y2={10} />
      <Lbl x={430} y={4} strong>
        Colon: criptas rectas
      </Lbl>
      <Lbl x={430} y={330} size={11}>
        sin vellosidades · muchas caliciformes
      </Lbl>
    </Svg>
  );
}

/* 23 · Hígado */
function HigadoUnidad() {
  return (
    <Svg
      id="ud-higado"
      title="Lobulillo hepático"
      desc="Hexágono con vena central, tríadas portales en las esquinas, sinusoides y hepatocitos en cordones."
    >
      <path
        d="M300 70 l104 60 v120 l-104 60 l-104 -60 v-120 Z"
        fill="var(--dg)"
        fillOpacity={0.04}
        stroke="var(--dg)"
        strokeWidth={2.4}
      />
      <circle
        cx={300}
        cy={190}
        r={14}
        fill="var(--dg)"
        fillOpacity={0.25}
        stroke="var(--dg)"
      />
      {[
        [300, 70],
        [404, 130],
        [404, 250],
        [300, 310],
        [196, 250],
        [196, 130],
      ].map(([x, y], i) => (
        <g key={i}>
          <circle cx={x} cy={y} r={13} fill="currentColor" fillOpacity={0.1} />
          <circle cx={x - 4} cy={y} r={3} strokeOpacity={0.6} />
          <circle cx={x + 4} cy={y - 3} r={3} strokeOpacity={0.6} />
          <circle cx={x + 4} cy={y + 4} r={3} strokeOpacity={0.6} />
        </g>
      ))}
      {[0, 60, 120, 180, 240, 300].map((a) => {
        const x = 300 + Math.cos((a * Math.PI) / 180) * 80;
        const y = 190 + Math.sin((a * Math.PI) / 180) * 80;
        return (
          <path
            key={a}
            d={`M300 190 L${x} ${y}`}
            strokeOpacity={0.25}
            strokeDasharray="3 5"
          />
        );
      })}
      {[40, 90, 140].map((r, i) => (
        <path
          key={r}
          d={`M${300 - r} ${190 - r * 0.4} q${r * 0.5} -14 ${r} 0 q${r * 0.5} 14 ${r} 0`}
          strokeOpacity={0.45 - i * 0.1}
        />
      ))}
      <Guide x1={300} y1={174} x2={300} y2={110} />
      <Lbl x={300} y={104} strong>
        Vena central
      </Lbl>
      <Guide x1={404} y1={130} x2={490} y2={90} />
      <Lbl x={494} y={86} anchor="start">
        Tríada portal
      </Lbl>
      <Lbl x={494} y={102} anchor="start" size={10}>
        (vena porta, arteria, conducto biliar)
      </Lbl>
      <Guide x1={360} y1={260} x2={450} y2={310} />
      <Lbl x={454} y={316} anchor="start">
        Sinusoides + hepatocitos
      </Lbl>
      <Lbl x={300} y={344} size={11}>
        Sangre: tríada → vena central. Bilis: hepatocito → canalículo → tríada.
      </Lbl>
    </Svg>
  );
}

/* 24 · Páncreas */
function PancreasUnidad() {
  return (
    <Svg
      id="ud-pancreas"
      title="Ácino pancreático e islote"
      desc="Ácino seroso con gránulos de cimógeno y células centroacinares; islote con células beta, alfa y delta."
    >
      <g transform="translate(180 150)">
        <circle
          cx={0}
          cy={0}
          r={54}
          fill="var(--dg)"
          fillOpacity={0.07}
          stroke="var(--dg)"
          strokeWidth={2.2}
        />
        <path d="M-40 30 q40 16 80 0" strokeOpacity={0.5} />
        <circle cx={0} cy={0} r={12} strokeOpacity={0.7} />
        <circle
          cx={-26}
          cy={20}
          r={7}
          fill="var(--dg)"
          fillOpacity={0.35}
          stroke="none"
        />
        <circle
          cx={26}
          cy={20}
          r={7}
          fill="var(--dg)"
          fillOpacity={0.35}
          stroke="none"
        />
        <circle
          cx={-34}
          cy={-8}
          r={7}
          fill="var(--dg)"
          fillOpacity={0.35}
          stroke="none"
        />
        <circle
          cx={34}
          cy={-8}
          r={7}
          fill="var(--dg)"
          fillOpacity={0.35}
          stroke="none"
        />
        <circle
          cx={-14}
          cy={-30}
          r={7}
          fill="var(--dg)"
          fillOpacity={0.35}
          stroke="none"
        />
        <circle
          cx={16}
          cy={-30}
          r={7}
          fill="var(--dg)"
          fillOpacity={0.35}
          stroke="none"
        />
        <path d="M12 6 q30 -18 56 -10" strokeOpacity={0.6} />
      </g>
      <g transform="translate(430 230)">
        <ellipse
          cx={0}
          cy={0}
          rx={50}
          ry={32}
          fill="var(--dg)"
          fillOpacity={0.08}
          stroke="var(--dg)"
        />
        <circle cx={-16} cy={-2} r={8} fill="var(--dg)" fillOpacity={0.35} />
        <circle cx={8} cy={-8} r={6} fill="var(--dg)" fillOpacity={0.2} />
        <circle cx={18} cy={8} r={6} fill="var(--dg)" fillOpacity={0.2} />
        <circle cx={-4} cy={10} r={5} strokeOpacity={0.6} />
      </g>
      <Guide x1={180} y1={80} x2={180} y2={44} />
      <Lbl x={180} y={38} strong>
        Ácino seroso
      </Lbl>
      <Guide x1={196} y1={150} x2={260} y2={110} />
      <Lbl x={264} y={106} anchor="start">
        Centroacinosas (HCO₃⁻)
      </Lbl>
      <Guide x1={430} y1={196} x2={430} y2={156} />
      <Lbl x={430} y={150} strong>
        Islote de Langerhans
      </Lbl>
      <Lbl x={430} y={282} size={11}>
        beta = insulina (centro) · alfa = glucagón · delta = somatostatina
      </Lbl>
      <Lbl x={300} y={338} size={11}>
        Base basófila (RER) + ápice eosinófilo (cimógeno): la firma del ácino
        pancreático.
      </Lbl>
    </Svg>
  );
}

/* 25 · Vesícula biliar */
function VesiculaBiliar() {
  return (
    <Svg
      id="ud-vesicula"
      title="Vesícula biliar"
      desc="Pared con epitelio cilíndrico, pliegues y senos de Rokitansky-Aschoff; conducto cístico hacia el colédoco."
    >
      <g transform="translate(230 180)">
        <path
          d="M-110 10 q110 -90 220 0 q-30 72 -110 78 q-80 -6 -110 -78 Z"
          fill="var(--dg)"
          fillOpacity={0.07}
          stroke="var(--dg)"
          strokeWidth={2.4}
        />
        <path d="M-94 18 q94 -74 188 0" strokeOpacity={0.6} />
        {[-76, -40, -4, 32, 68].map((x) => (
          <path
            key={x}
            d={`M${x} ${24 + Math.abs(x) * 0.08} q10 26 0 46`}
            strokeOpacity={0.6}
          />
        ))}
        <path
          d="M-60 6 q12 30 0 60 M0 -6 q12 34 0 66 M60 2 q10 28 0 54"
          strokeDasharray="5 4"
          strokeOpacity={0.5}
        />
        <path d="M110 30 q46 6 72 30" strokeWidth={3} />
      </g>
      <path d="M412 240 q60 20 100 -2" strokeWidth={3} strokeOpacity={0.6} />
      <Guide x1={230} y1={120} x2={230} y2={80} />
      <Lbl x={230} y={74} strong>
        Epitelio cilíndrico simple
      </Lbl>
      <Guide x1={170} y1={200} x2={96} y2={240} />
      <Lbl x={92} y={246} anchor="end">
        Pliegues mucosos
      </Lbl>
      <Guide x1={300} y1={214} x2={380} y2={272} />
      <Lbl x={384} y={278} anchor="start" strong>
        Senos de Rokitansky-Aschoff
      </Lbl>
      <Guide x1={418} y1={238} x2={470} y2={196} />
      <Lbl x={474} y={192} anchor="start">
        Conducto cístico → colédoco
      </Lbl>
      <Lbl x={320} y={330} size={11}>
        Sin muscular de la mucosa ni submucosa; concentra la bilis 10× (Na⁺/Cl⁻
        y agua por ósmosis).
      </Lbl>
    </Svg>
  );
}

const DIAGRAMS: Record<string, () => ReactNode> = {
  "membrana-transporte": MembranaTransporte,
  "organelos-no-membranosos": OrganelosNoMembranosos,
  "organelos-membranosos-nucleo": OrganelosMembranosos,
  "tejido-epitelial": TejidoEpitelial,
  "tejido-conectivo": TejidoConectivo,
  "tejido-cartilaginoso": TejidoCartilaginoso,
  "tejido-oseo": TejidoOseo,
  "tejido-muscular": TejidoMuscular,
  "neurona-sinapsis": NeuronaSinapsis,
  "neuroglia-mielina": NeurogliaMielina,
  "snc-meninges-lcr": SncMeninges,
  "nervio-periferico": NervioPeriférico,
  "tejido-sanguineo": TejidoSanguineo,
  "organos-linfoides": OrganosLinfoides,
  cardiovascular: CardiovascularUnidad,
  respiratorio: RespiratorioUnidad,
  urinario: UrinarioUnidad,
  endocrino: EndocrinoUnidad,
  "ojo-vision": OjoVision,
  "cavidad-oral-gusto": CavidadOral,
  "esofago-estomago": EsofagoEstomago,
  intestino: IntestinoUnidad,
  higado: HigadoUnidad,
  pancreas: PancreasUnidad,
  "vesicula-biliar": VesiculaBiliar,
};

export function UnitDiagram({
  unitId,
  systemId,
  className,
}: {
  unitId: string;
  systemId: string;
  className?: string;
}) {
  const Diagram = DIAGRAMS[unitId];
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
