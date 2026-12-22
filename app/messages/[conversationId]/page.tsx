import { notFound } from "next/navigation";
import { MessagesPage } from "@/components/pages/messages-page";
import { conversations, getConversation } from "@/lib/chat-data";

export function generateStaticParams() {
  return conversations.map(({ id }) => ({ conversationId: id }));
}

export default async function Page({
  params,
}: {
  params: Promise<{ conversationId: string }>;
}) {
  const { conversationId } = await params;
  if (!getConversation(conversationId)) notFound();

  return <MessagesPage conversationId={conversationId} />;
}
