import { Cpu } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-pico-border py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <Cpu className="w-4 h-4 text-pico-green" />
            <span className="text-sm text-pico-muted">
              Atelier Raspberry Pi Pico W — Exploration & Découverte
            </span>
          </div>
          <p className="text-xs text-pico-muted/50">
            Projet pédagogique • Aucun composant externe requis
          </p>
        </div>
      </div>
    </footer>
  );
}
