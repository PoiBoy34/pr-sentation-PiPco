import { HelpCircle, Zap, Wifi, CircuitBoard, DollarSign, Code2, Box, Check } from "lucide-react";

const features = [
  {
    icon: CircuitBoard,
    title: "Microcontrôleur RP2040",
    points: ["Double cœur ARM Cortex-M0+", "Cadencé à 133 MHz", "264 Ko de RAM, 2 Mo de flash"],
    color: "text-pico-green",
    bg: "bg-pico-green/10",
    border: "border-pico-green/20",
  },
  {
    icon: Wifi,
    title: "Wi-Fi intégré",
    points: ["Puce CYW43439", "Wi-Fi 802.11n (2.4 GHz)", "C'est le « W » de Pico W"],
    color: "text-iot-blue",
    bg: "bg-iot-blue/10",
    border: "border-iot-blue/20",
  },
  {
    icon: DollarSign,
    title: "Seulement 6 $ CAD",
    points: ["L'un des moins chers du marché", "Carte complète prête à l'emploi", "Aucun composant supplémentaire requis"],
    color: "text-cyber-orange",
    bg: "bg-cyber-orange/10",
    border: "border-cyber-orange/20",
  },
  {
    icon: Code2,
    title: "Programmable facilement",
    points: ["Compatible MicroPython & CircuitPython", "Aucun compilateur nécessaire", "Éditeur simple (ex : Thonny)"],
    color: "text-net-purple",
    bg: "bg-net-purple/10",
    border: "border-net-purple/20",
  },
  {
    icon: Zap,
    title: "26 GPIO polyvalents",
    points: ["Entrées / sorties numériques", "Connecter capteurs, LEDs, moteurs…", "Possibilités infinies"],
    color: "text-cyber-red",
    bg: "bg-cyber-red/10",
    border: "border-cyber-red/20",
  },
  {
    icon: Box,
    title: "Ultra compact",
    points: ["51 × 21 mm (taille d'un pouce)", "Se glisse partout", "Très faible consommation d'énergie"],
    color: "text-pico-green",
    bg: "bg-pico-green/10",
    border: "border-pico-green/20",
  },
];

export function Introduction() {
  return (
    <section id="intro" className="py-24 sm:py-32 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-iot-blue/10 border border-iot-blue/20 mb-6">
            <HelpCircle className="w-3.5 h-3.5 text-iot-blue" />
            <span className="text-xs font-medium text-iot-blue uppercase tracking-wider">Préambule</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-white mb-6">
            Mais au fait, c'est quoi<br />
            <span className="gradient-text">un Raspberry Pi Pico W ?</span>
          </h2>
          <p className="text-pico-muted max-w-3xl mx-auto text-base sm:text-lg leading-relaxed">
            Jamais entendu parler de cette petite carte ? Pas de panique !
            Voici l'essentiel avant de plonger dans les projets.
          </p>
        </div>

        {/* Explainer box — bullet point version */}
        <div className="max-w-4xl mx-auto mb-20">
          <div className="rounded-2xl border border-pico-border bg-pico-card/50 p-6 sm:p-8 md:p-10 backdrop-blur-sm">
            <h3 className="text-xl sm:text-2xl font-bold text-white mb-5 flex items-center gap-3">
              <span className="text-2xl">🤔</span> Un micro-quoi ?
            </h3>
            <ul className="space-y-3">
              {[
                { text: "Un ordinateur entier réduit à la taille d'un bâton de colle", highlight: true },
                { text: "Une puce capable d'exécuter des programmes, lire des capteurs et se connecter au Wi-Fi", highlight: false },
                { text: "Pas d'écran, pas de clavier, pas de souris → il exécute un seul programme en boucle", highlight: false },
                { text: "Ultra-rapide, ultra-fiable et ultra-économe en énergie", highlight: false },
                { text: "Le « W » = Wi-Fi intégré → peut rejoindre ou créer un réseau sans fil", highlight: true },
                { text: "Parfait pour : objets connectés, automatisation, projets embarqués", highlight: false },
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-3">
                  <Check className={`w-4 h-4 mt-0.5 flex-shrink-0 ${item.highlight ? "text-pico-green" : "text-pico-muted"}`} />
                  <span className={`text-sm sm:text-base leading-relaxed ${item.highlight ? "text-white font-medium" : "text-pico-text"}`}>
                    {item.text}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Difference callout */}
        <div className="max-w-4xl mx-auto mb-20">
          <div className="rounded-2xl border border-net-purple/20 bg-net-purple/5 p-6 sm:p-8">
            <h3 className="text-lg font-bold text-net-purple mb-4 flex items-center gap-2">
              <span className="text-xl">⚡</span> Raspberry Pi classique vs Pico W
            </h3>
            <div className="grid sm:grid-cols-2 gap-4">
              <div className="rounded-xl border border-pico-border bg-pico-card/50 p-4">
                <h4 className="text-white font-bold text-sm mb-3">🖥️ Raspberry Pi (classique)</h4>
                <ul className="space-y-2">
                  {["Mini-ordinateur complet", "A un OS (Linux)", "Multi-tâches", "À partir de ~45 $ CAD"].map((t, i) => (
                    <li key={i} className="flex items-center gap-2 text-sm text-pico-muted">
                      <span className="w-1.5 h-1.5 rounded-full bg-pico-muted/50 flex-shrink-0" />
                      {t}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="rounded-xl border border-pico-green/20 bg-pico-green/5 p-4">
                <h4 className="text-white font-bold text-sm mb-3">⚙️ Raspberry Pi Pico W</h4>
                <ul className="space-y-2">
                  {["Microcontrôleur spécialisé", "Pas d'OS, exécute 1 programme", "Ultra-rapide & fiable", "Seulement 6 $ CAD"].map((t, i) => (
                    <li key={i} className="flex items-center gap-2 text-sm text-pico-green">
                      <span className="w-1.5 h-1.5 rounded-full bg-pico-green/50 flex-shrink-0" />
                      {t}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* Analogy callout */}
        <div className="max-w-4xl mx-auto mb-20">
          <div className="rounded-2xl border border-cyber-orange/20 bg-cyber-orange/5 p-6 sm:p-8">
            <h3 className="text-lg font-bold text-cyber-orange mb-4 flex items-center gap-2">
              <span className="text-xl">💡</span> Analogie simple
            </h3>
            <ul className="space-y-2">
              {[
                "Votre PC = couteau suisse (navigation web, jeux, bureautique…)",
                "Le Pico W = scalpel (une seule tâche, mais exécutée parfaitement)",
                "Consommation d'énergie ridicule + coût dérisoire",
                "On le retrouve dans : thermostats connectés, sonnettes intelligentes, arrosage auto…",
              ].map((text, i) => (
                <li key={i} className="flex items-start gap-3">
                  <span className="text-cyber-orange mt-1 flex-shrink-0">→</span>
                  <span className="text-pico-text text-sm sm:text-base leading-relaxed">{text}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Feature grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {features.map((f) => (
            <div
              key={f.title}
              className={`rounded-xl border ${f.border} ${f.bg} p-5 sm:p-6 card-hover`}
            >
              <f.icon className={`w-8 h-8 ${f.color} mb-4`} />
              <h4 className="text-white font-bold text-base mb-3">{f.title}</h4>
              <ul className="space-y-1.5">
                {f.points.map((point, i) => (
                  <li key={i} className="flex items-center gap-2 text-pico-muted text-sm">
                    <span className={`w-1 h-1 rounded-full ${f.color === "text-pico-green" ? "bg-pico-green/60" : f.color === "text-iot-blue" ? "bg-iot-blue/60" : f.color === "text-cyber-orange" ? "bg-cyber-orange/60" : f.color === "text-net-purple" ? "bg-net-purple/60" : "bg-cyber-red/60"} flex-shrink-0`} />
                    {point}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
