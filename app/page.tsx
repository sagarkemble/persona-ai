import { personas } from "@/lib/personas";
import { PersonaCard } from "@/components/PersonaCard";

export default function Home() {
  const personaList = Object.values(personas);

  return (
    <div className="min-h-screen bg-gray-50 px-4 py-12 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
            Choose a Persona
          </h1>
          <p className="mt-4 text-lg text-gray-500">
            Select an AI persona to start chatting.
          </p>
        </div>
        
        <div className="grid gap-4 sm:grid-cols-2">
          {personaList.map((persona) => (
            <PersonaCard key={persona.id} persona={persona} />
          ))}
        </div>
      </div>
    </div>
  );
}
