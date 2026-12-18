import { useEffect, useState } from "react";
import type { ReactNode } from "react";
import {
  BookMarked,
  ChartColumn,
  Flame,
  House,
  Images,
  Layers,
  Microscope,
  Moon,
  RefreshCw,
  Search,
  Sun,
  Target,
} from "lucide-react";
import { useStore } from "../lib/store-context";
import { answeredToday, effectiveStreak } from "../lib/progress";
import { usePrefs } from "../lib/prefs";
import type { Prefs } from "../lib/prefs";
import { Ring } from "./Ring";
import { CommandPalette } from "./CommandPalette";

const NAV_GROUPS = [
  {
    label: "Estudiar",
    items: [
      { id: "inicio", label: "Inicio", icon: House },
      { id: "sistemas", label: "Sistemas", icon: Layers },
      { id: "unidades", label: "Unidades", icon: Microscope },
      { id: "atlas", label: "Atlas", icon: Images },
    ],
  },
  {
    label: "Practicar",
    items: [
      { id: "practicar", label: "Practicar", icon: Target },
      { id: "repaso", label: "Repaso", icon: RefreshCw },
    ],
  },
  {
    label: "Tú",
    items: [
      { id: "progreso", label: "Progreso", icon: ChartColumn },
      { id: "biblioteca", label: "Biblioteca", icon: BookMarked },
    ],
  },
];

const MOBILE_NAV = [
  { id: "inicio", label: "Inicio", icon: House },
  { id: "sistemas", label: "Sistemas", icon: Layers },
  { id: "atlas", label: "Atlas", icon: Images },
  { id: "practicar", label: "Practicar", icon: Target },
  { id: "repaso", label: "Repaso", icon: RefreshCw },
];

function navActiveOf(active: string): string {
  if (active === "sistema") return "sistemas";
  if (active === "unidad") return "unidades";
  if (
    active === "quiz" ||
    active === "simulacro" ||
    active === "identificacion"
  )
    return "practicar";
  return active;
}

function Logo({ compact = false }: { compact?: boolean }) {
  return (
    <a
      href="#/inicio"
      className="flex items-center gap-3"
      aria-label="SOMA — ir al inicio"
    >
      <span
        className="relative grid h-10 w-10 place-items-center rounded-2xl bg-accent text-accentink"
        style={{
          boxShadow:
            "0 10px 22px -12px color-mix(in srgb, var(--accent) 70%, transparent)",
        }}
      >
        <svg
          viewBox="0 0 24 24"
          className="h-5 w-5"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M3 12h3l2.2-5.5 3.2 11L14 12h7" />
        </svg>
      </span>
      <span>
        <span className="block font-display text-[24px] leading-none font-semibold tracking-tight text-ink">
          SOMA
        </span>
        {!compact && (
          <span className="mt-1 block text-[10px] font-semibold tracking-[0.2em] text-ink3 uppercase">
            Atlas vivo del cuerpo
          </span>
        )}
      </span>
    </a>
  );
}

function PrefsControls({
  prefs,
  compact = false,
}: {
  prefs: Prefs;
  compact?: boolean;
}) {
  const dark = prefs.theme === "dark";
  return (
    <div
      className={`flex items-center gap-1.5 ${compact ? "" : "justify-between"}`}
    >
      <button
        type="button"
        onClick={prefs.toggleTheme}
        className="icon-btn"
        aria-label={
          dark
            ? "Cambiar a tema papel (claro)"
            : "Cambiar a tema noche (oscuro)"
        }
        title={dark ? "Tema papel" : "Tema noche"}
      >
        {dark ? <Sun size={16} /> : <Moon size={16} />}
      </button>
      <div
        className="flex items-center rounded-xl border border-line bg-surface"
        role="group"
        aria-label="Tamaño de letra"
      >
        <button
          type="button"
          onClick={prefs.decScale}
          disabled={prefs.scale === 0}
          className="grid h-9 w-9 place-items-center rounded-l-xl text-xs font-bold text-ink2 transition hover:bg-surface2 hover:text-ink disabled:opacity-35"
          aria-label="Reducir tamaño de letra"
          title="Letra más chica"
        >
          A−
        </button>
        <span className="h-5 w-px bg-line" aria-hidden="true" />
        <button
          type="button"
          onClick={prefs.incScale}
          disabled={prefs.scale === 3}
          className="grid h-9 w-9 place-items-center rounded-r-xl text-sm font-bold text-ink2 transition hover:bg-surface2 hover:text-ink disabled:opacity-35"
          aria-label="Aumentar tamaño de letra"
          title="Letra más grande"
        >
          A+
        </button>
      </div>
    </div>
  );
}

export function Layout({
  active,
  children,
}: {
  active: string;
  children: ReactNode;
}) {
  const { progress } = useStore();
  const prefs = usePrefs();
  const navActive = navActiveOf(active);
  const today = answeredToday(progress);
  const goal = progress.dailyGoal;
  const goalPct = goal > 0 ? Math.min(1, today / goal) : 0;
  const streak = effectiveStreak(progress);
  const [paletteOpen, setPaletteOpen] = useState(false);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setPaletteOpen((v) => !v);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <div className="min-h-svh lg:pl-[17rem]">
      <a
        href="#contenido"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:bg-accent focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-accentink"
      >
        Saltar al contenido
      </a>

      {/* Sidebar escritorio */}
      <aside className="fixed inset-y-0 left-0 z-40 hidden w-[17rem] flex-col border-r border-line bg-bg2/75 px-5 py-6 backdrop-blur-xl lg:flex">
        <Logo />

        <nav
          className="mt-7 flex flex-1 flex-col gap-5 overflow-y-auto"
          aria-label="Navegación principal"
        >
          {NAV_GROUPS.map((group) => (
            <div key={group.label}>
              <p className="label-xs px-3">{group.label}</p>
              <div className="mt-1.5 flex flex-col gap-0.5">
                {group.items.map((item) => {
                  const Icon = item.icon;
                  const isActive = navActive === item.id;
                  return (
                    <a
                      key={item.id}
                      href={`#/${item.id}`}
                      aria-current={isActive ? "page" : undefined}
                      className={`group flex items-center gap-3 rounded-xl px-3 py-2 text-sm font-medium transition ${
                        isActive
                          ? "bg-surface text-ink ring-1 ring-line"
                          : "text-ink2 hover:bg-surface/70 hover:text-ink"
                      }`}
                    >
                      <Icon
                        size={17}
                        strokeWidth={2}
                        className={
                          isActive
                            ? "text-accent"
                            : "text-ink3 group-hover:text-ink2"
                        }
                      />
                      {item.label}
                      {isActive && (
                        <span className="ml-auto h-1.5 w-1.5 rounded-full bg-accent" />
                      )}
                    </a>
                  );
                })}
              </div>
            </div>
          ))}
        </nav>

        <button
          type="button"
          onClick={() => setPaletteOpen(true)}
          className="mt-4 flex w-full items-center gap-2.5 rounded-xl border border-line bg-surface px-3 py-2.5 text-sm text-ink3 transition hover:border-linestrong hover:text-ink"
          aria-label="Buscar en SOMA (Control K)"
        >
          <Search size={16} />
          <span className="flex-1 text-left">Buscar…</span>
          <kbd className="kbd">Ctrl K</kbd>
        </button>

        <a
          href="#/progreso"
          className="mt-4 block rounded-2xl border border-line bg-surface p-4 transition hover:border-linestrong"
          aria-label={`Meta diaria: ${today} de ${goal} preguntas. Racha: ${streak} días`}
        >
          <div className="flex items-center gap-3">
            <Ring
              value={goalPct}
              size={52}
              stroke={5}
              ariaLabel={`Meta diaria ${Math.round(goalPct * 100)}%`}
            >
              <span className="num text-sm font-bold text-ink">{today}</span>
            </Ring>
            <div className="min-w-0">
              <p className="label-xs">Meta diaria</p>
              <p className="mt-0.5 text-sm text-ink2">
                {today} de {goal} preguntas
              </p>
              <p className="mt-1 flex items-center gap-1 text-xs font-semibold text-gold">
                <Flame size={13} /> {streak} {streak === 1 ? "día" : "días"} de
                racha
              </p>
            </div>
          </div>
        </a>

        <div className="mt-3">
          <PrefsControls prefs={prefs} />
        </div>

        <p className="mt-3 px-1 text-[11px] leading-relaxed text-ink3">
          Basado en Ross, Moore, Guyton y Nielsen. Local, sin conexión, sin
          costo.
        </p>
      </aside>

      {/* Barra superior móvil */}
      <header className="sticky top-0 z-30 flex items-center justify-between gap-2 border-b border-line bg-bg/85 px-4 py-2.5 backdrop-blur-xl lg:hidden">
        <Logo compact />
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setPaletteOpen(true)}
            className="icon-btn"
            aria-label="Buscar en SOMA"
          >
            <Search size={16} />
          </button>
          <span className="chip text-gold">
            <Flame size={13} /> {streak}
          </span>
          <PrefsControls prefs={prefs} compact />
        </div>
      </header>

      <main
        id="contenido"
        className="mx-auto w-full max-w-6xl px-4 pt-6 pb-32 sm:px-6 lg:px-10 lg:pt-10 lg:pb-20"
      >
        {children}
      </main>

      {/* Dock inferior móvil */}
      <nav
        className="fixed inset-x-3 bottom-2.5 z-40 flex items-stretch justify-around rounded-2xl border border-line bg-surface/95 px-1 py-1 backdrop-blur-xl lg:hidden"
        style={{
          marginBottom: "env(safe-area-inset-bottom)",
          boxShadow:
            "0 14px 34px -16px rgb(var(--shadow-rgb) / 0.45), 0 1px 0 rgb(var(--shadow-rgb) / 0.04)",
        }}
        aria-label="Navegación principal"
      >
        {MOBILE_NAV.map((item) => {
          const Icon = item.icon;
          const isActive = navActive === item.id;
          return (
            <a
              key={item.id}
              href={`#/${item.id}`}
              aria-current={isActive ? "page" : undefined}
              className={`flex flex-1 flex-col items-center gap-0.5 rounded-xl px-1 py-1.5 text-[10px] font-semibold transition ${
                isActive
                  ? "bg-accentsoft text-accent"
                  : "text-ink3 hover:text-ink"
              }`}
            >
              <Icon size={19} strokeWidth={isActive ? 2.4 : 2} />
              {item.label}
            </a>
          );
        })}
      </nav>

      <CommandPalette
        open={paletteOpen}
        onClose={() => setPaletteOpen(false)}
      />
    </div>
  );
}
