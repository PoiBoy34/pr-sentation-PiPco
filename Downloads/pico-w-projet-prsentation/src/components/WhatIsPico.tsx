import { Cpu, ArrowRight, Server, Shield, Wifi, Check } from "lucide-react";

const useCases = [
  {
    icon: Server,
    title: "Internet des Objets (IoT)",
    points: ["Collecter des données de capteurs", "Envoyer sur le cloud ou afficher sur page web locale"],
    color: "text-iot-blue",
  },
  {
    icon: Shield,
    title: "Cybersécurité",
    points: ["Simuler des périphériques USB", "Tester la sécurité physique des systèmes"],
    color: "text-cyber-red",
  },
  {
    icon: Wifi,
    title: "Réseautage",
    points: ["Créer des points d'accès Wi-Fi", "Portails captifs & passerelles réseau"],
    color: "text-net-purple",
  },
];

export function WhatIsPico() {
  return (
    <section id="what-is-pico" className="py-24 sm:py-32 relative">
      {/* Background accent */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-pico-green/[0.02] to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-pico-green/10 border border-pico-green/20 mb-6">
            <Cpu className="w-3.5 h-3.5 text-pico-green" />
            <span className="text-xs font-medium text-pico-green uppercase tracking-wider">
              Utilité & Applications
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-white mb-6">
            Pourquoi le Pico W est<br />
            <span className="gradient-text">si populaire ?</span>
          </h2>
          <p className="text-pico-muted max-w-3xl mx-auto text-base sm:text-lg leading-relaxed">
            Puissance + connectivité + prix mini = l'outil de référence pour les makers, étudiants et pros de la sécurité.
          </p>
        </div>

        {/* Two-column layout */}
        <div className="grid lg:grid-cols-2 gap-10 items-start mb-16">
          {/* Left: Explanation */}
          <div className="space-y-6">
            <div className="rounded-2xl border border-pico-border bg-pico-card p-6 sm:p-8">
              <h3 className="text-xl font-bold text-white mb-5">🎯 Le but de cet atelier</h3>
              <ul className="space-y-3">
                {[
                  { text: "Prouver qu'avec 6 $ CAD et zéro composant externe, on réalise des projets impressionnants", bold: true },
                  { text: "Toucher à 3 piliers de l'informatique moderne : IoT, cybersécurité, réseautage", bold: false },
                  { text: "Chaque projet : quelques minutes, un Pico W + un câble USB + un PC", bold: false },
                  { text: "Pas de soudure, pas de breadboard, pas de composant externe", bold: false },
                  { text: "Démystifier ces technologies : accessible à tous, peu importe le niveau", bold: true },
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <Check className={`w-4 h-4 mt-0.5 flex-shrink-0 ${item.bold ? "text-pico-green" : "text-pico-muted"}`} />
                    <span className={`text-sm sm:text-base leading-relaxed ${item.bold ? "text-white font-medium" : "text-pico-text"}`}>
                      {item.text}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Process steps */}
            <div className="rounded-2xl border border-pico-border bg-pico-card p-6 sm:p-8">
              <h3 className="text-xl font-bold text-white mb-5">📋 Comment ça fonctionne ?</h3>
              <div className="space-y-4">
                {[
                  { step: "1", text: "Écrire un programme en MicroPython sur son ordinateur" },
                  { step: "2", text: "Transférer le fichier sur le Pico W via USB" },
                  { step: "3", text: "Le Pico exécute le code automatiquement au démarrage" },
                  { step: "4", text: "Interagir avec le résultat (Wi-Fi, navigateur, USB…)" },
                ].map((s) => (
                  <div key={s.step} className="flex items-start gap-4">
                    <div className="flex-shrink-0 w-8 h-8 rounded-lg bg-pico-green/10 border border-pico-green/20 flex items-center justify-center">
                      <span className="text-pico-green font-bold text-sm">{s.step}</span>
                    </div>
                    <p className="text-pico-text text-sm sm:text-base pt-1">{s.text}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right: Use cases + Board visualization */}
          <div className="space-y-6">
            {/* Board card */}
            <div className="rounded-2xl border border-pico-border bg-pico-card p-6 sm:p-8 text-center">
              <div className="relative mx-auto w-64 h-36 rounded-xl bg-gradient-to-br from-green-900/40 to-green-800/20 border border-pico-green/30 flex items-center justify-center animate-pulse-glow mb-6">
                <div className="absolute top-2 left-2 w-3 h-3 rounded-full bg-pico-green/60" />
                <div className="absolute top-2 right-2 w-3 h-3 rounded-full bg-pico-green/30" />
                <div className="absolute bottom-2 left-2 w-3 h-3 rounded-full bg-pico-green/30" />
                <div className="absolute bottom-2 right-2 w-3 h-3 rounded-full bg-pico-green/60" />
                {/* Pin rows */}
                <div className="absolute left-0 top-6 bottom-6 w-1 flex flex-col justify-between py-1">
                  {Array.from({ length: 10 }).map((_, i) => (
                    <div key={`l${i}`} className="w-1.5 h-1 bg-yellow-500/60 rounded-full -ml-0.5" />
                  ))}
                </div>
                <div className="absolute right-0 top-6 bottom-6 w-1 flex flex-col justify-between py-1">
                  {Array.from({ length: 10 }).map((_, i) => (
                    <div key={`r${i}`} className="w-1.5 h-1 bg-yellow-500/60 rounded-full -mr-0.5" />
                  ))}
                </div>
                {/* Chip */}
                <div className="w-16 h-16 rounded-lg bg-gray-800 border border-gray-600 flex items-center justify-center">
                  <span className="text-[8px] text-gray-400 font-mono">RP2040</span>
                </div>
                {/* USB port */}
                <div className="absolute -top-1 left-1/2 -translate-x-1/2 w-8 h-3 bg-gray-600 rounded-t-sm border-x border-t border-gray-500" />
                {/* WiFi chip */}
                <div className="absolute top-4 right-6 w-6 h-4 rounded bg-gray-700 border border-gray-600 flex items-center justify-center">
                  <span className="text-[5px] text-gray-500 font-mono">WiFi</span>
                </div>
              </div>
              <p className="text-pico-muted text-sm">
                Représentation simplifiée du Raspberry Pi Pico W
              </p>
            </div>

            {/* Use case cards */}
            {useCases.map((uc) => (
              <div
                key={uc.title}
                className="group rounded-xl border border-pico-border bg-pico-card p-5 card-hover cursor-default"
              >
                <div className="flex items-start gap-4">
                  <div className="p-2.5 rounded-lg bg-white/5">
                    <uc.icon className={`w-5 h-5 ${uc.color}`} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="text-white font-bold text-sm mb-2">{uc.title}</h4>
                    <ul className="space-y-1">
                      {uc.points.map((point, i) => (
                        <li key={i} className="flex items-center gap-2 text-pico-muted text-sm">
                          <span className="text-pico-muted/50">•</span>
                          {point}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <ArrowRight className="w-4 h-4 text-pico-muted/30 group-hover:text-white/50 transition-colors flex-shrink-0 mt-1" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
