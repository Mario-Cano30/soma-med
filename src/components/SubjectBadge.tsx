import type { Subject } from "../types";
import { SUBJECT_MAP } from "../types";

export function SubjectBadge({
  subject,
  size = "sm",
}: {
  subject: Subject;
  size?: "sm" | "md";
}) {
  const meta = SUBJECT_MAP[subject];
  const sizeCls =
    size === "md" ? "px-3 py-1 text-xs" : "px-2.5 py-0.5 text-[11px]";
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full font-semibold tracking-wider uppercase ${sizeCls}`}
      style={{
        backgroundColor: meta.soft,
        color: meta.color,
        boxShadow: `inset 0 0 0 1px color-mix(in srgb, ${meta.color} 32%, transparent)`,
      }}
    >
      <span
        className="h-1.5 w-1.5 rounded-full"
        style={{ backgroundColor: meta.color }}
      />
      {meta.name}
    </span>
  );
}
