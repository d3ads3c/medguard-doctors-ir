import Link from "next/link";
import { Avatar } from "@/components/ui/avatar";
import { Icon } from "@/components/ui/icon";
import { StatusBadge } from "@/components/ui/status-badge";
import type { MedicalCardData } from "@/lib/medical-dashboard";

export function MedicalCard({
  card,
  featured = false,
}: {
  card: MedicalCardData;
  featured?: boolean;
}) {
  return (
    <article className={`medical-card${featured ? " medical-card-featured" : ""}`}>
      <div className="medical-card-heading">
        <Avatar name={card.name} size="small" tone={card.avatarTone} />
        <div className="medical-card-person">
          <strong>{card.name}</strong>
          <span>{card.identifier}</span>
        </div>
        <StatusBadge tone={card.statusTone}>{card.statusLabel}</StatusBadge>
      </div>
      <div className="medical-card-meta">
        {card.meta.map((item) => (
          <div className="medical-meta-item" key={item.label}>
            <span>{item.label}</span>
            <strong>{item.value}</strong>
          </div>
        ))}
      </div>
      <div className="medical-card-items">
        {card.items.map((item) => (
          <div className="medical-card-item" key={`${item.title}-${item.detail}`}>
            <span className={`medical-item-icon item-${item.tone}`}><Icon name={item.icon} size={14} /></span>
            <div className="medical-item-copy">
              <strong>{item.title}</strong>
              <span>{item.detail}</span>
            </div>
            {item.value && <span className="medical-item-value">{item.value}</span>}
          </div>
        ))}
      </div>
      <div className="medical-note">
        <span>{card.noteLabel}</span>
        <p>{card.note}</p>
      </div>
      <Link className="medical-card-action" href={card.href}>
        {card.action}<Icon name="arrow-up" size={14} />
      </Link>
    </article>
  );
}
