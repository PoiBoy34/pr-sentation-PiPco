import { Target, Lightbulb, Sparkles } from "lucide-react";

interface ProjectCardProps {
  number: number;
  emoji: string;
  title: string;
  subtitle: string;
  color: string;
  borderColor: string;
  bgColor: string;
  glowClass: string;
  conceptPoints: string[];
  butPoints: string[];
  coolPoints: string[];
  tags: string[];
}

export function ProjectCard({
  number,
  emoji,
  title,
  subtitle,
  color,
  borderColor,
  bgColor,
  glowClass,
  conceptPoints,
  butPoints,
  coolPoints,
  tags,
}: ProjectCardProps) {
  return (
    <div className={`rounded-2xl border ${borderColor} bg-pico-card overflow-hidden card-hover ${glowClass}`}>
      {/* Header */}
      <div className={`${bgColor} px-6 sm:px-8 py-6 border-b ${borderColor}`}>
        <div className="flex items-start justify-between mb-4">
          <div className={`inline-flex items-center gap-2 px-3 py-1 rounded-full bg-black/20 border ${borderColor}`}>
            <span className="text-xs font-bold" style={{ color }}>
              PROJET {number}
            </span>
          </div>
          <span className="text-3xl">{emoji}</span>
        </div>
        <h3 className="text-xl sm:text-2xl font-black text-white mb-2">{title}</h3>
        <p className="text-sm font-medium" style={{ color }}>
          {subtitle}
        </p>
      </div>

      {/* Body */}
      <div className="px-6 sm:px-8 py-6 space-y-5">
        {/* Concept */}
        <div className="space-y-2.5">
          <div className="flex items-center gap-2">
            <Target className="w-4 h-4" style={{ color }} />
            <span className="text-sm font-bold text-white">Le Concept</span>
          </div>
          <ul className="space-y-1.5 pl-6">
            {conceptPoints.map((point, i) => (
              <li key={i} className="flex items-start gap-2 text-pico-text text-sm leading-relaxed">
                <span className="mt-1.5 flex-shrink-0 w-1 h-1 rounded-full" style={{ backgroundColor: color }} />
                {point}
              </li>
            ))}
          </ul>
        </div>

        {/* But */}
        <div className="space-y-2.5">
          <div className="flex items-center gap-2">
            <Lightbulb className="w-4 h-4" style={{ color }} />
            <span className="text-sm font-bold text-white">Le But</span>
          </div>
          <ul className="space-y-1.5 pl-6">
            {butPoints.map((point, i) => (
              <li key={i} className="flex items-start gap-2 text-pico-text text-sm leading-relaxed">
                <span className="mt-1.5 flex-shrink-0 w-1 h-1 rounded-full" style={{ backgroundColor: color }} />
                {point}
              </li>
            ))}
          </ul>
        </div>

        {/* Cool factor */}
        <div className={`rounded-xl p-4 border ${borderColor}`} style={{ backgroundColor: `${color}08` }}>
          <div className="flex items-center gap-2 mb-2.5">
            <Sparkles className="w-4 h-4" style={{ color }} />
            <span className="text-sm font-bold" style={{ color }}>
              Pourquoi c'est cool
            </span>
          </div>
          <ul className="space-y-1.5">
            {coolPoints.map((point, i) => (
              <li key={i} className="flex items-start gap-2 text-pico-text text-sm leading-relaxed">
                <span className="mt-1  flex-shrink-0" style={{ color }}>→</span>
                {point}
              </li>
            ))}
          </ul>
        </div>

        {/* Tags */}
        <div className="flex flex-wrap gap-2 pt-2">
          {tags.map((tag) => (
            <span
              key={tag}
              className={`px-2.5 py-1 rounded-md text-xs font-medium border ${borderColor}`}
              style={{ color, backgroundColor: `${color}10` }}
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
