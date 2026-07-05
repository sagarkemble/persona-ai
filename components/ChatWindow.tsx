"use client";

import { useEffect, useRef } from "react";
import type { UIMessage as Message } from "ai";
import type { Persona } from "@/lib/personas";
import { MessageBubble } from "./MessageBubble";

interface ChatWindowProps {
  messages: Message[];
  persona: Persona;
  isLoading: boolean;
}

export function ChatWindow({ messages, persona, isLoading }: ChatWindowProps) {
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (bottomRef.current) {
      bottomRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, isLoading]);

  return (
    <div className="flex-1 overflow-y-auto px-4 py-6 scroll-smooth">
      <div className="max-w-3xl mx-auto flex flex-col">
        {messages.length === 0 ? (
          <div className="text-center py-20 text-gray-400 text-sm">
            Start a conversation with {persona.name}
          </div>
        ) : (
          messages.map((message) => (
            <MessageBubble key={message.id} message={message} persona={persona} />
          ))
        )}
        
        {isLoading && messages[messages.length - 1]?.role === "user" && (
          <div className="flex w-full gap-3 py-4 justify-start">
            <div className="w-8 h-8 rounded-full bg-gray-900 overflow-hidden flex items-center justify-center shrink-0 mt-1">
              <img src={persona.avatar} alt={persona.name} className="w-full h-full object-cover" />
            </div>
            <div className="bg-gray-100 h-10 w-24 rounded-2xl rounded-tl-sm animate-pulse" />
          </div>
        )}
        
        <div ref={bottomRef} className="h-px" />
      </div>
    </div>
  );
}
