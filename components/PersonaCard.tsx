import Link from "next/link";
import type { Persona } from "@/lib/personas";

interface PersonaCardProps {
  persona: Persona;
}

export function PersonaCard({ persona }: PersonaCardProps) {
  const initial = persona.name.charAt(0);

  return (
    <Link
      href={`/chat/${persona.id}`}
      className="group flex items-center gap-4 p-4 rounded-2xl bg-white border border-gray-100 hover:border-gray-300 hover:shadow-sm transition-all duration-200"
    >
      <div className="w-14 h-14 rounded-full bg-gray-900 overflow-hidden flex items-center justify-center text-xl font-medium shrink-0 group-hover:scale-105 transition-transform duration-200">
        <img src={persona.avatar} alt={persona.name} className="w-full h-full object-cover" />
      </div>
      <div>
        <h3 className="font-semibold text-gray-900">{persona.name}</h3>
        <p className="text-sm text-gray-500 mt-0.5">{persona.tagline}</p>
      </div>
    </Link>
  );
}
