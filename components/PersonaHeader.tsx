import Link from "next/link";
import { ChevronLeft } from "lucide-react";
import type { Persona } from "@/lib/personas";

interface PersonaHeaderProps {
  persona: Persona;
}

export function PersonaHeader({ persona }: PersonaHeaderProps) {
  const initial = persona.name.charAt(0);

  return (
    <header className="sticky top-0 z-10 bg-white/80 backdrop-blur-md border-b border-gray-100 px-4 py-3 flex items-center gap-3">
      <Link
        href="/"
        className="p-2 -ml-2 rounded-full hover:bg-gray-100 transition-colors text-gray-500"
        aria-label="Back to personas"
      >
        <ChevronLeft className="w-5 h-5" />
      </Link>
      
      <div className="w-10 h-10 rounded-full bg-gray-900 overflow-hidden flex items-center justify-center font-medium shrink-0">
        <img src={persona.avatar} alt={persona.name} className="w-full h-full object-cover" />
      </div>
      
      <div className="flex flex-col">
        <h1 className="font-semibold text-gray-900 text-sm">{persona.name}</h1>
        <span className="text-xs text-gray-500">{persona.channel}</span>
      </div>
    </header>
  );
}
