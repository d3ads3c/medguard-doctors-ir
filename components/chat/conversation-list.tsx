import Link from "next/link";
import { Avatar } from "@/components/ui/avatar";
import { Icon } from "@/components/ui/icon";
import type { Conversation } from "@/lib/chat-data";

export function ConversationList({
  conversations,
  selectedId,
  search,
  onSearch,
  unreadOnly,
  onUnreadOnlyChange,
}: {
  conversations: (Conversation & { preview: string })[];
  selectedId: string;
  search: string;
  onSearch: (value: string) => void;
  unreadOnly: boolean;
  onUnreadOnlyChange: (value: boolean) => void;
}) {
  const filtered = conversations.filter((conversation) => {
    const matchesSearch = `${conversation.name} ${conversation.patientId} ${conversation.condition} ${conversation.preview}`
      .toLocaleLowerCase()
      .includes(search.trim().toLocaleLowerCase());
    return matchesSearch && (!unreadOnly || conversation.unreadCount > 0);
  });

  return (
    <aside className="chat-inbox" aria-label="فهرست گفتگوها">
      <div className="chat-inbox-heading">
        <div><h2>گفتگوها</h2><span>{conversations.length} بیمار</span></div>
        <Link className="chat-tool-button" href="/patients" aria-label="انتخاب بیمار برای گفتگو"><Icon name="plus" size={17} /></Link>
      </div>
      <label className="chat-search">
        <Icon name="search" size={16} />
        <input
          aria-label="جستجو در گفتگوها"
          type="search"
          value={search}
          onChange={(event) => onSearch(event.target.value)}
          placeholder="نام بیمار یا موضوع گفتگو"
        />
      </label>
      <div className="chat-filter-tabs" role="group" aria-label="فیلتر گفتگوها">
        <button type="button" className={!unreadOnly ? "chat-tab-active" : ""} onClick={() => onUnreadOnlyChange(false)}>همه</button>
        <button type="button" className={unreadOnly ? "chat-tab-active" : ""} onClick={() => onUnreadOnlyChange(true)}>
          خوانده‌نشده <span>{conversations.reduce((total, item) => total + item.unreadCount, 0)}</span>
        </button>
      </div>
      <div className="conversation-scroll">
        {filtered.map((conversation) => (
          <Link
            href={`/messages/${conversation.id}`}
            key={conversation.id}
            className={`chat-conversation${selectedId === conversation.id ? " chat-conversation-active" : ""}`}
            aria-current={selectedId === conversation.id ? "page" : undefined}
          >
            <span className="chat-avatar-wrap">
              <Avatar name={conversation.name} size="medium" tone={conversation.avatarTone} />
              {conversation.online && <span className="online-indicator" />}
            </span>
            <span className="chat-conversation-copy">
              <span className="chat-conversation-top"><strong>{conversation.name}</strong><time>{conversation.time}</time></span>
              <span className="chat-conversation-preview">{conversation.preview}</span>
              <span className="chat-conversation-topic">{conversation.condition}</span>
            </span>
            {conversation.unreadCount > 0 && <span className="chat-unread-count">{conversation.unreadCount}</span>}
          </Link>
        ))}
        {filtered.length === 0 && <div className="chat-empty-list">گفتگویی مطابق جستجو پیدا نشد.</div>}
      </div>
      <div className="chat-inbox-footer"><Icon name="shield" size={14} /><span>گفتگوهای بیماران محرمانه است.</span></div>
    </aside>
  );
}
