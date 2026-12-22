import { ChatPage } from "@/components/chat/chat-page";

export function MessagesPage({ conversationId }: { conversationId: string }) {
  return <ChatPage conversationId={conversationId} />;
}
