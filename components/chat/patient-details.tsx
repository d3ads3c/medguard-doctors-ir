import Link from "next/link";
import { Avatar } from "@/components/ui/avatar";
import { Icon } from "@/components/ui/icon";
import type { Conversation } from "@/lib/chat-data";

export function PatientDetails({ conversation }: { conversation: Conversation }) {
  return (
    <aside className="patient-details" aria-label="اطلاعات بیمار">
      <div className="patient-details-heading"><strong>اطلاعات بیمار</strong><button className="chat-tool-button" type="button" aria-label="گزینه‌های بیمار"><Icon name="more" size={17} /></button></div>
      <div className="patient-profile">
        <Avatar name={conversation.name} size="large" tone={conversation.avatarTone} />
        <strong>{conversation.name}</strong>
        <span>{conversation.condition}</span>
        <span className="patient-record-id"><Icon name="file" size={13} /> شناسه {conversation.patientId}</span>
      </div>
      <div className="patient-detail-list">
        <div><span className="detail-icon"><Icon name="phone" size={15} /></span><span><small>شماره تماس</small><strong>{conversation.phone}</strong></span></div>
        <div><span className="detail-icon"><Icon name="calendar" size={15} /></span><span><small>نوبت بعدی</small><strong>{conversation.appointment}</strong></span></div>
        <div><span className="detail-icon"><Icon name="heart" size={15} /></span><span><small>وضعیت پرونده</small><strong>در حال پیگیری</strong></span></div>
      </div>
      <div className="patient-detail-actions">
        <Link href="/patients"><Icon name="file" size={15} /> پرونده پزشکی</Link>
        <Link href="/appointments"><Icon name="calendar" size={15} /> نوبت‌ها</Link>
      </div>
      <div className="privacy-note"><Icon name="shield" size={15} /><span>اطلاعات این گفتگو محرمانه و امن نگهداری می‌شود.</span></div>
    </aside>
  );
}
