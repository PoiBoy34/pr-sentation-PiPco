import { CheckCircle2, ExternalLink } from "lucide-react";

const takeaways = [
  {
    emoji: "🌡️",
    title: "Projet 1 — Serveur Météo",
    points: [
      "Un microcontrôleur peut être un serveur web autonome",
      "Base de tout objet connecté (IoT)",
    ],
    color: "text-iot-blue",
    border: "border-iot-blue/20",
  },
  {
    emoji: "⌨️",
    title: "Projet 2 — Rubber Ducky",
    points: [
      "Un simple câble USB peut être un vecteur d'attaque",
      "La sécurité physique est aussi importante que la sécurité logicielle",
    ],
    color: "text-cyber-red",
    border: "border-cyber-red/20",
  },
  {
    emoji: "🌐",
    title: "Projet 3 — Portail Captif",
    points: [
      "Créer son propre réseau et serveur sans infrastructure externe",
      "Accessible à tous, même sans connaissances réseau avancées",
    ],
    color: "text-net-purple",
    border: "border-net-purple/20",
  },
];

const resources = [
  { label: "Documentation officielle Pico W", url: "https://www.raspberrypi.com/documentation/microcontrollers/raspberry-pi-pico.html" },
  { label: "MicroPython pour Pico", url: "https://micropython.org/download/RPI_PICO_W/" },
  { label: "Thonny IDE (éditeur recommandé)", url: "https://thonny.org/" },
  { label: "CircuitPython (pour le Rubber Ducky)", url: "https://circuitpython.org/board/raspberry_pi_pico/" },
];

export function Conclusion() {
  return (
    <section id="conclusion" className="py-24 sm:py-32 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-pico-green/[0.02] to-transparent" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-white mb-6">
            Ce qu'il faut{" "}
            <span className="gradient-text">retenir</span>
          </h2>
          <p className="text-pico-muted max-w-2xl mx-auto text-base sm:text-lg leading-relaxed">
            Une seule carte à <strong className="text-white">6 $ CAD</strong> → trois piliers de l'informatique moderne explorés.
          </p>
        </div>

        {/* Takeaways */}
        <div className="space-y-4 mb-16">
          {takeaways.map((t) => (
            <div
              key={t.title}
              className={`p-5 rounded-xl border ${t.border} bg-pico-card`}
            >
              <div className="flex items-center gap-3 mb-3">
                <CheckCircle2 className={`w-5 h-5 ${t.color} flex-shrink-0`} />
                <h4 className="text-white font-bold text-sm">
                  {t.emoji} {t.title}
                </h4>
              </div>
              <ul className="space-y-1.5 pl-8">
                {t.points.map((point, i) => (
                  <li key={i} className="flex items-start gap-2 text-pico-muted text-sm">
                    <span className="mt-1.5 w-1 h-1 rounded-full bg-pico-muted/50 flex-shrink-0" />
                    {point}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Key message */}
        <div className="rounded-2xl border border-pico-green/20 bg-pico-green/5 p-6 sm:p-8 mb-16">
          <p className="text-lg sm:text-xl text-white font-semibold mb-4 text-center">
            💡 La leçon principale
          </p>
          <ul className="space-y-2 max-w-2xl mx-auto">
            {[
              "La technologie n'est pas réservée aux experts",
              "Curiosité + quelques lignes de code + un microcontrôleur = impact réel",
              "Applicable à la domotique, la sécurité informatique et le réseautage",
              "Coût total de l'atelier : 6 $ CAD et un câble USB",
            ].map((point, i) => (
              <li key={i} className="flex items-start gap-3">
                <span className="text-pico-green mt-0.5 flex-shrink-0">✓</span>
                <span className="text-pico-text text-sm sm:text-base leading-relaxed">{point}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Resources */}
        <div className="rounded-2xl border border-pico-border bg-pico-card p-6 sm:p-8">
          <h3 className="text-xl font-bold text-white mb-6 text-center">📚 Ressources pour aller plus loin</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {resources.map((r) => (
              <a
                key={r.label}
                href={r.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 p-3 rounded-lg border border-pico-border hover:bg-white/5 hover:border-pico-green/30 transition-all group"
              >
                <ExternalLink className="w-4 h-4 text-pico-muted group-hover:text-pico-green transition-colors flex-shrink-0" />
                <span className="text-sm text-pico-text group-hover:text-white transition-colors">{r.label}</span>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
