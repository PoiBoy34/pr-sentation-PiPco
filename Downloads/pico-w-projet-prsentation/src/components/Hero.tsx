import { Rocket, ChevronDown } from "lucide-react";

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background grid */}
      <div className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%234dc850' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }}
      />

      {/* Glowing orbs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-pico-green/5 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-iot-blue/5 rounded-full blur-3xl" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-net-purple/3 rounded-full blur-3xl" />

      <div className="relative z-10 text-center px-4 max-w-5xl mx-auto">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-pico-green/10 border border-pico-green/20 mb-8">
          <Rocket className="w-4 h-4 text-pico-green" />
          <span className="text-sm font-medium text-pico-green">Atelier d'Exploration</span>
        </div>

        {/* Main title */}
        <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-black tracking-tight mb-6">
          <span className="text-white">Raspberry Pi</span>
          <br />
          <span className="gradient-text">Pico W</span>
        </h1>

        {/* Subtitle */}
        <p className="text-lg sm:text-xl md:text-2xl text-pico-muted max-w-3xl mx-auto mb-4 leading-relaxed">
          Découvrir la puissance d'un{" "}
          <span className="text-white font-semibold">microcontrôleur connecté</span>{" "}
          sans aucun composant externe.
        </p>

        <p className="text-base text-pico-muted/70 max-w-2xl mx-auto mb-10">
          Trois projets concrets pour explorer l'IoT, la cybersécurité et le réseautage — 
          le tout sur une carte de la taille d'un doigt.
        </p>

        {/* CTA */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
          <a
            href="#intro"
            className="px-8 py-3.5 rounded-xl bg-pico-green text-pico-dark font-bold text-sm hover:bg-pico-green/90 transition-all hover:shadow-lg hover:shadow-pico-green/20"
          >
            Commencer l'exploration
          </a>
          <a
            href="#projects"
            className="px-8 py-3.5 rounded-xl border border-pico-border text-pico-text font-medium text-sm hover:bg-white/5 transition-all"
          >
            Voir les projets
          </a>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-6 max-w-lg mx-auto">
          {[
            { value: "3", label: "Projets" },
            { value: "6$", label: "CAD seulement" },
            { value: "0", label: "Composant externe" },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="text-2xl sm:text-3xl font-black text-white">{stat.value}</div>
              <div className="text-xs sm:text-sm text-pico-muted mt-1">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <ChevronDown className="w-6 h-6 text-pico-muted/50" />
        </div>
      </div>
    </section>
  );
}
