import { Layers } from "lucide-react";
import { ProjectCard } from "./ProjectCard";

const projects = [
  {
    number: 1,
    emoji: "🌡️",
    title: "Le Serveur Météo Interne",
    subtitle: "IoT & Web",
    color: "#58a6ff",
    borderColor: "border-iot-blue/20",
    bgColor: "bg-iot-blue/5",
    glowClass: "hover:glow-blue",
    conceptPoints: [
      "Utilise le capteur de température intégré à la puce RP2040",
      "Le Pico W se connecte au Wi-Fi et lance un serveur HTTP",
      "On tape son adresse IP dans un navigateur → température en temps réel",
      "La page web est générée directement par le Pico",
    ],
    butPoints: [
      "Comprendre le fonctionnement d'un objet connecté (IoT)",
      "Servir une page web depuis un microcontrôleur",
      "Interagir avec un navigateur (téléphone ou PC)",
      "Base de tout projet domotique : capteur → traitement → affichage",
    ],
    coolPoints: [
      "La température monte en posant son doigt sur le processeur !",
      "Quelques lignes de code = un vrai objet connecté fonctionnel",
      "Extensible avec d'autres capteurs (humidité, lumière…)",
    ],
    tags: ["IoT", "HTTP", "Capteur", "Wi-Fi", "MicroPython"],
  },
  {
    number: 2,
    emoji: "⌨️",
    title: "L'Injecteur « Rubber Ducky »",
    subtitle: "Cybersécurité & HID",
    color: "#f85149",
    borderColor: "border-cyber-red/20",
    bgColor: "bg-cyber-red/5",
    glowClass: "hover:glow-red",
    conceptPoints: [
      "Le Pico se fait passer pour un clavier USB (HID)",
      "L'ordinateur cible le reconnaît comme un clavier standard",
      "Séquence de frappes automatisée dès le branchement",
      "Ex : ouvrir un terminal, taper des commandes, lancer un script",
    ],
    butPoints: [
      "Explorer le concept de HID (Human Interface Device)",
      "Sensibiliser aux vulnérabilités physiques des ports USB",
      "Un appareil anodin peut prendre le contrôle d'un PC en secondes",
      "Outil essentiel en test d'intrusion (pentest)",
    ],
    coolPoints: [
      "L'outil préféré des pentesters professionnels",
      "En 2 secondes, automatise des tâches complexes sur n'importe quel OS",
      "Un vrai « Rubber Ducky » coûte 80 $+ → ici, seulement 6 $ CAD !",
    ],
    tags: ["HID", "USB", "Pentest", "CircuitPython", "Sécurité"],
  },
  {
    number: 3,
    emoji: "🌐",
    title: "Le Portail Captif Autonome",
    subtitle: "Réseautage",
    color: "#bc8cff",
    borderColor: "border-net-purple/20",
    bgColor: "bg-net-purple/5",
    glowClass: "hover:glow-purple",
    conceptPoints: [
      "Crée un réseau Wi-Fi ouvert et autonome",
      "Tout appareil qui se connecte est redirigé vers une page d'accueil",
      "Le Pico = point d'accès Wi-Fi + serveur DNS + serveur HTTP",
      "Page d'accueil 100% personnalisable",
    ],
    butPoints: [
      "Configurer un Point d'Accès (AP) depuis un microcontrôleur",
      "Gérer les requêtes DNS/HTTP pour forcer un portail",
      "Même mécanisme que les portails Wi-Fi d'hôtels / aéroports",
      "Comprendre le fonctionnement bas-niveau d'un réseau",
    ],
    coolPoints: [
      "Partager un CV, un menu ou des infos dans un lieu public",
      "Aucune connexion Internet requise — tout est autonome",
      "Le Pico crée littéralement son propre mini-Internet",
    ],
    tags: ["Wi-Fi AP", "DNS", "HTTP", "Réseau", "MicroPython"],
  },
];

export function Projects() {
  return (
    <section id="projects" className="py-24 sm:py-32 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-iot-blue/[0.015] to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-pico-green/10 border border-pico-green/20 mb-6">
            <Layers className="w-3.5 h-3.5 text-pico-green" />
            <span className="text-xs font-medium text-pico-green uppercase tracking-wider">
              Les 3 Projets
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-white mb-6">
            Explorer, créer,{" "}
            <span className="gradient-text">comprendre</span>
          </h2>
          <p className="text-pico-muted max-w-3xl mx-auto text-base sm:text-lg leading-relaxed">
            Trois projets — <strong className="text-white">aucun composant externe</strong> —
            juste le Pico W, un câble USB et votre curiosité.
          </p>
        </div>

        {/* Project cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-8">
          {projects.map((project) => (
            <ProjectCard key={project.number} {...project} />
          ))}
        </div>

        {/* Bottom note */}
        <div className="mt-12 text-center">
          <div className="inline-flex items-center gap-3 px-5 py-3 rounded-xl bg-pico-card border border-pico-border">
            <span className="text-lg">📌</span>
            <p className="text-sm text-pico-muted">
              Matériel requis : un{" "}
              <strong className="text-white">Raspberry Pi Pico W</strong> (6 $ CAD)
              {" "}+ un câble micro-USB. C'est tout.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
