"use client";

import { use, useEffect, useState } from "react";
import { useChat } from "@ai-sdk/react";
import { DefaultChatTransport } from "ai";
import { notFound } from "next/navigation";
import { personas } from "@/lib/personas";
import { PersonaHeader } from "@/components/PersonaHeader";
import { ChatWindow } from "@/components/ChatWindow";
import { ChatInput } from "@/components/ChatInput";

interface ChatPageProps {
  params: Promise<{ personaId: string }>;
}

export default function ChatPage(props: ChatPageProps) {
  // Unwrap params using React.use for Next.js 15+ async params
  const params = use(props.params);
  const { personaId } = params;
  
  const persona = personas[personaId];

  // If persona doesn't exist, show 404
  if (!persona) {
    notFound();
  }

  const [input, setInput] = useState("");

  const { messages, status, sendMessage } = useChat({
    id: personaId, // Unique id per persona so they don't share state
    transport: new DefaultChatTransport({
      api: "/api/chat",
      body: { personaId },
    }),
  });

  const isLoading = status === 'submitted' || status === 'streaming';

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setInput(e.target.value);
  };

  const handleSubmit = (e?: React.FormEvent<HTMLFormElement>) => {
    if (e) {
      e.preventDefault();
    }
    if (!input.trim() || isLoading) return;
    sendMessage({ text: input });
    setInput("");
  };

  return (
    <div className="flex flex-col h-[100dvh] bg-white">
      <PersonaHeader persona={persona} />
      
      <ChatWindow
        messages={messages}
        persona={persona}
        isLoading={isLoading}
      />
      
      <ChatInput
        input={input}
        handleInputChange={handleInputChange}
        handleSubmit={handleSubmit}
        isLoading={isLoading}
      />
    </div>
  );
}
