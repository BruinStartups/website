export function PlaceholderImage({
  label,
  className = "",
}: {
  label: string;
  className?: string;
}) {
  return (
    <div
      className={`flex items-center justify-center ${className}`}
      style={{
        backgroundImage:
          "repeating-linear-gradient(135deg, var(--ph-a) 0px, var(--ph-a) 2px, var(--ph-b) 2px, var(--ph-b) 12px)",
      }}
    >
      <span className="font-mono text-[11px] text-ink-faint">{label}</span>
    </div>
  );
}
