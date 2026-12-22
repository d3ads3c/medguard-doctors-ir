"use client";

import { useEffect, useRef, useState, type FormEvent, type KeyboardEvent } from "react";
import { Avatar } from "@/components/ui/avatar";
import { Icon } from "@/components/ui/icon";
import type { ChatMessage, Conversation } from "@/lib/chat-data";

export function ConversationThread({
  conversation,
  messages,
  onSend,
}: {
  conversation: Conversation;
  messages: ChatMessage[];
  onSend: (text: string) => void;
}) {
  const [draft, setDraft] = useState("");
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [messages.length]);

  function sendMessage(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const message = draft.trim();
    if (!message) return;
    onSend(message);
    setDraft("");
  }

  function handleKeyDown(event: KeyboardEvent<HTMLTextAreaElement>) {
    if (event.key === "Enter" && !event.shiftKey) {
      event.preventDefault();
      event.currentTarget.form?.requestSubmit();
    }
  }

  return (
    <section className="chat-thread" aria-label={`گفتگو با ${conversation.name}`}>
      <header className="thread-header">
        <Avatar name={conversation.name} size="medium" tone={conversation.avatarTone} />
        <div className="thread-patient">
          <strong>{conversation.name}</strong>
          <span><i className={conversation.online ? "online-dot" : "offline-dot"} />{conversation.online ? "آنلاین" : "آخرین بازدید اخیراً"} · {conversation.condition}</span>
        </div>
        <div className="thread-actions">
          <button className="chat-tool-button" type="button" aria-label="تماس تلفنی"><Icon name="phone" size={16} /></button>
          <button className="chat-tool-button" type="button" aria-label="تماس تصویری"><Icon name="video" size={17} /></button>
          <button className="chat-tool-button" type="button" aria-label="گزینه‌های گفتگو"><Icon name="more" size={18} /></button>
        </div>
      </header>

      <div className="thread-messages" aria-live="polite">
        <div className="thread-date"><span>امروز</span></div>
        {messages.map((message) => (
          <div className={`message-row message-${message.sender}`} key={message.id}>
            <div className="message-bubble">
              <p>{message.text}</p>
              {message.attachment && (
                <div className="message-attachment">
                  <span><Icon name="file" size={17} /></span>
                  <span><strong>{message.attachment.name}</strong><small>{message.attachment.detail}</small></span>
                  <Icon name="download" size={15} />
                </div>
              )}
              <span className="message-meta">{message.time}{message.sender === "doctor" && <Icon name={message.read ? "check-check" : "check"} size={13} />}</span>
            </div>
          </div>
        ))}
        <div ref={messagesEndRef} />
      </div>

      <form className="chat-composer" onSubmit={sendMessage}>
        <div className="composer-toolbar">
          <button type="button" aria-label="افزودن فایل"><Icon name="paperclip" size={18} /></button>
          <button type="button" aria-label="افزودن تصویر"><Icon name="image" size={18} /></button>
          <button type="button" aria-label="افزودن شکلک"><Icon name="smile" size={18} /></button>
        </div>
        <div className="composer-entry">
          <textarea
            aria-label="متن پیام"
            value={draft}
            onChange={(event) => setDraft(event.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="پیام خود را بنویسید..."
            rows={1}
          />
          <button className="send-message-button" type="submit" disabled={!draft.trim()} aria-label="ارسال پیام"><Icon name="send" size={16} /></button>
        </div>
        <span className="composer-hint">برای ارسال سریع، Enter را بزنید</span>
      </form>
    </section>
  );
}
