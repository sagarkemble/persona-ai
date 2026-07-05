import { cn } from "@/lib/utils";
import type { UIMessage as Message } from "ai";
import type { Persona } from "@/lib/personas";

interface MessageBubbleProps {
  message: Message;
  persona: Persona;
}

export function MessageBubble({ message, persona }: MessageBubbleProps) {
  console.log("MessageBubble message:", message);
  const isUser = message.role === "user";
  const initial = isUser ? "U" : persona.name.charAt(0);

  return (
    <div className={cn("flex w-full gap-3 py-4", isUser ? "justify-end" : "justify-start")}>
      {!isUser && (
        <div className="w-8 h-8 rounded-full bg-gray-900 overflow-hidden flex items-center justify-center font-medium shrink-0 text-sm mt-1">
          <img src={persona.avatar} alt={persona.name} className="w-full h-full object-cover" />
        </div>
      )}
      
      <div
        className={cn(
          "max-w-[85%] sm:max-w-[75%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed",
          isUser
            ? "bg-gray-100 text-gray-900 rounded-tr-sm"
            : "bg-transparent text-gray-800"
        )}
      >
        {message.parts && message.parts.length > 0
          ? message.parts
              .filter((part) => part.type === "text")
              .map((part: any, i) => <span key={i}>{part.text}</span>)
          : (message as any).content || (message as any).text || ""}
      </div>

      {isUser && (
        <div className="w-8 h-8 rounded-full bg-gray-200 text-gray-600 flex items-center justify-center font-medium shrink-0 text-sm mt-1">
          {initial}
        </div>
      )}
    </div>
  );
}
