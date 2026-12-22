const tones = ["blue", "peach", "mint", "violet", "rose"] as const;

export function Avatar({
  name,
  size = "medium",
  tone,
}: {
  name: string;
  size?: "small" | "medium" | "large";
  tone?: (typeof tones)[number];
}) {
  const initials = name.trim().split(/\s+/).slice(0, 2).map((part) => part[0]).join("");
  const color = tone ?? tones[name.length % tones.length];

  return (
    <span className={`avatar avatar-${size} avatar-${color}`} aria-label={name}>
      {initials}
    </span>
  );
}
