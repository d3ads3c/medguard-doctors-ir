"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { DoctorHeader } from "@/components/dashboard/doctor-header";
import { ConversationList } from "@/components/chat/conversation-list";
import { ConversationThread } from "@/components/chat/conversation-thread";
import { PatientDetails } from "@/components/chat/patient-details";
import { Icon } from "@/components/ui/icon";
import { conversations, getConversation, type ChatMessage } from "@/lib/chat-data";

export function ChatPage({ conversationId }: { conversationId: string }) {
  const conversation = getConversation(conversationId);
  const [search, setSearch] = useState("");
  const [unreadOnly, setUnreadOnly] = useState(false);
  const [messagesById, setMessagesById] = useState<Record<string, ChatMessage[]>>(() =>
    Object.fromEntries(conversations.map((item) => [item.id, item.messages])),
  );

  const visibleConversations = useMemo(
    () => conversations.map((item) => ({
      ...item,
      preview: messagesById[item.id]?.at(-1)?.text ?? item.lastMessage,
    })),
    [messagesById],
  );

  if (!conversation) {
    throw new Error(`Conversation "${conversationId}" was not found.`);
  }
  const activeConversationId = conversation.id;
  const initialMessages = conversation.messages;

  function sendMessage(text: string) {
    const time = new Intl.DateTimeFormat("fa-IR", { hour: "2-digit", minute: "2-digit" }).format(new Date());
    const message: ChatMessage = {
      id: `reply-${Date.now()}`,
      sender: "doctor",
      text,
      time,
      read: false,
    };

    setMessagesById((current) => ({
      ...current,
      [activeConversationId]: [...(current[activeConversationId] ?? initialMessages), message],
    }));
  }

  const unreadTotal = conversations.reduce((total, item) => total + item.unreadCount, 0);

  return (
    <div className="medical-app chat-app">
      <header className="dashboard-header">
        <DoctorHeader route="/messages" search={search} onSearch={setSearch} />
        <div className="dashboard-hero">
          <div className="dashboard-title-row">
            <div>
              <h1>پیام‌ها</h1>
              <p className="dashboard-subtitle">گفتگوی امن و مستقیم با بیماران مطب</p>
            </div>
            <Link className="hero-action" href="/patients"><Icon name="plus" size={15} /> انتخاب بیمار</Link>
          </div>
          <div className="summary-grid chat-summary-grid">
            <div className="summary-card"><div className="summary-card-top"><span>همه گفتگوها</span><span className="summary-icon summary-violet"><Icon name="users" size={14} /></span></div><strong>۱۲</strong></div>
            <div className="summary-card"><div className="summary-card-top"><span>پیام خوانده‌نشده</span><span className="summary-icon summary-amber"><Icon name="mail" size={14} /></span></div><strong>{unreadTotal.toLocaleString("fa-IR")}</strong></div>
            <div className="summary-card"><div className="summary-card-top"><span>در انتظار پاسخ</span><span className="summary-icon summary-mint"><Icon name="clock" size={14} /></span></div><strong>۴</strong></div>
            <div className="summary-card"><div className="summary-card-top"><span>پیگیری امروز</span><span className="summary-icon summary-rose"><Icon name="heart" size={14} /></span></div><strong>۶</strong></div>
          </div>
        </div>
      </header>

      <main className="chat-layout">
        <ConversationList
          conversations={visibleConversations}
          selectedId={conversation.id}
          search={search}
          onSearch={setSearch}
          unreadOnly={unreadOnly}
          onUnreadOnlyChange={setUnreadOnly}
        />
        <ConversationThread
          conversation={conversation}
          messages={messagesById[conversation.id] ?? conversation.messages}
          onSend={sendMessage}
        />
        <PatientDetails conversation={conversation} />
      </main>
    </div>
  );
}
