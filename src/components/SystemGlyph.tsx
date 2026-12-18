export function SystemGlyph({
  emoji,
  accent = "var(--accent)",
  size = "md",
}: {
  emoji: string;
  accent?: string;
  size?: "sm" | "md" | "lg" | "xl";
}) {
  const sizes: Record<string, string> = {
    sm: "h-9 w-9 rounded-xl text-lg",
    md: "h-12 w-12 rounded-2xl text-2xl",
    lg: "h-14 w-14 rounded-2xl text-3xl",
    xl: "h-16 w-16 rounded-[1.25rem] text-4xl",
  };
  return (
    <span
      className={`grid shrink-0 place-items-center ${sizes[size]}`}
      style={{
        backgroundColor: `color-mix(in srgb, ${accent} 13%, transparent)`,
        boxShadow: `inset 0 0 0 1px color-mix(in srgb, ${accent} 30%, transparent)`,
      }}
    >
      <span aria-hidden="true">{emoji}</span>
    </span>
  );
}
