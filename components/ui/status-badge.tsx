export function StatusBadge({
  children,
  tone = "green",
}: {
  children: React.ReactNode;
  tone?: "green" | "blue" | "amber" | "rose" | "neutral";
}) {
  return <span className={`status-badge status-${tone}`}>{children}</span>;
}
