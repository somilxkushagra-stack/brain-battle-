import React from 'react';
import { 
  Calculator, 
  Brain, 
  Binary, 
  Eye, 
  Zap, 
  Dices,
  Sparkles
} from 'lucide-react';
import { GameCategory } from '../types/game';

export interface CategoryMeta {
  id: GameCategory;
  name: string;
  shortName: string;
  emoji: string;
  icon: React.ReactNode;
  bgLight: string;
  textColor: string;
  borderColor: string;
  pillBadge: string;
  dotColor: string;
  glowColor: string;
  tagline: string;
}

export const CATEGORY_META_MAP: Record<GameCategory, CategoryMeta> = {
  math: {
    id: 'math',
    name: 'Mental Math',
    shortName: 'MATH',
    emoji: '🧮',
    icon: <Calculator className="w-3.5 h-3.5 text-sky-600" />,
    bgLight: 'bg-sky-50/90',
    textColor: 'text-sky-800',
    borderColor: 'border-sky-300',
    pillBadge: 'bg-sky-100 text-sky-800 border-sky-300',
    dotColor: 'bg-sky-500',
    glowColor: 'shadow-sky-200/60',
    tagline: 'Speed Arithmetic & Hacks'
  },
  logic: {
    id: 'logic',
    name: 'Logic & Reasoning',
    shortName: 'LOGIC',
    emoji: '🧠',
    icon: <Brain className="w-3.5 h-3.5 text-purple-600" />,
    bgLight: 'bg-purple-50/90',
    textColor: 'text-purple-800',
    borderColor: 'border-purple-300',
    pillBadge: 'bg-purple-100 text-purple-800 border-purple-300',
    dotColor: 'bg-purple-500',
    glowColor: 'shadow-purple-200/60',
    tagline: 'Deduction & Syllogisms'
  },
  pattern: {
    id: 'pattern',
    name: 'Pattern Recognition',
    shortName: 'PATTERN',
    emoji: '🔢',
    icon: <Binary className="w-3.5 h-3.5 text-emerald-600" />,
    bgLight: 'bg-emerald-50/90',
    textColor: 'text-emerald-800',
    borderColor: 'border-emerald-300',
    pillBadge: 'bg-emerald-100 text-emerald-800 border-emerald-300',
    dotColor: 'bg-emerald-500',
    glowColor: 'shadow-emerald-200/60',
    tagline: 'Sequences & Series'
  },
  memory: {
    id: 'memory',
    name: 'Memory Matrix',
    shortName: 'MEMORY',
    emoji: '👀',
    icon: <Eye className="w-3.5 h-3.5 text-amber-600" />,
    bgLight: 'bg-amber-50/90',
    textColor: 'text-amber-800',
    borderColor: 'border-amber-300',
    pillBadge: 'bg-amber-100 text-amber-800 border-amber-300',
    dotColor: 'bg-amber-500',
    glowColor: 'shadow-amber-200/60',
    tagline: 'Flash Retention & Spatial'
  },
  reaction: {
    id: 'reaction',
    name: 'Reaction Reflex',
    shortName: 'REFLEX',
    emoji: '⚡',
    icon: <Zap className="w-3.5 h-3.5 text-rose-600" />,
    bgLight: 'bg-rose-50/90',
    textColor: 'text-rose-800',
    borderColor: 'border-rose-300',
    pillBadge: 'bg-rose-100 text-rose-800 border-rose-300',
    dotColor: 'bg-rose-500',
    glowColor: 'shadow-rose-200/60',
    tagline: 'Stroop & Split-Second Speed'
  },
  random: {
    id: 'random',
    name: 'All-Star Gauntlet',
    shortName: 'ALL-STAR',
    emoji: '🎲',
    icon: <Dices className="w-3.5 h-3.5 text-fuchsia-600" />,
    bgLight: 'bg-fuchsia-50/90',
    textColor: 'text-fuchsia-800',
    borderColor: 'border-fuchsia-300',
    pillBadge: 'bg-fuchsia-100 text-fuchsia-800 border-fuchsia-300',
    dotColor: 'bg-fuchsia-500',
    glowColor: 'shadow-fuchsia-200/60',
    tagline: 'Dynamic Shifting Challenges'
  }
};

interface CategoryBadgeProps {
  category: GameCategory;
  size?: 'sm' | 'md' | 'lg';
  showIcon?: boolean;
  showEmoji?: boolean;
  showDot?: boolean;
  showTagline?: boolean;
  clickable?: boolean;
  isActive?: boolean;
  onClick?: () => void;
  className?: string;
}

export const CategoryBadge: React.FC<CategoryBadgeProps> = ({
  category,
  size = 'md',
  showIcon = true,
  showEmoji = false,
  showDot = false,
  showTagline = false,
  clickable = false,
  isActive = false,
  onClick,
  className = ''
}) => {
  const meta = CATEGORY_META_MAP[category] || CATEGORY_META_MAP.random;

  const sizeClasses = {
    sm: 'px-2 py-0.5 text-[10px] gap-1.5 rounded-lg font-mono',
    md: 'px-2.5 py-1 text-xs gap-2 rounded-xl font-heading font-bold',
    lg: 'px-3.5 py-1.5 text-sm gap-2.5 rounded-2xl font-cyber font-bold tracking-wide'
  }[size];

  return (
    <div
      onClick={clickable ? onClick : undefined}
      className={`inline-flex items-center border transition-all duration-200 select-none shadow-xs ${meta.bgLight} ${meta.textColor} ${meta.borderColor} ${sizeClasses} ${
        clickable ? 'cursor-pointer hover:scale-105 active:scale-95 hover:shadow-sm' : ''
      } ${isActive ? `ring-2 ring-offset-1 ${meta.borderColor} ${meta.glowColor} shadow-md` : ''} ${className}`}
    >
      {showDot && (
        <span className={`w-2 h-2 rounded-full ${meta.dotColor} shrink-0 animate-pulse`} />
      )}
      {showEmoji && (
        <span className="shrink-0 text-sm leading-none">{meta.emoji}</span>
      )}
      {showIcon && (
        <span className="shrink-0">{meta.icon}</span>
      )}
      <span className="truncate">{meta.shortName}</span>
      {showTagline && (
        <span className="text-[10px] opacity-75 font-sans font-normal border-l border-current pl-1.5 ml-0.5 hidden sm:inline">
          {meta.tagline}
        </span>
      )}
    </div>
  );
};

/**
 * Dashboard Category Badges Overview Bar
 */
export const DashboardCategoryBar: React.FC<{
  selectedCategory?: GameCategory;
  onSelectCategory?: (category: GameCategory) => void;
}> = ({ selectedCategory, onSelectCategory }) => {
  const categories: GameCategory[] = ['math', 'logic', 'pattern', 'memory', 'reaction', 'random'];

  return (
    <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-2.5 py-2.5 px-3 rounded-2xl bg-white/70 border border-pink-200/80 shadow-xs backdrop-blur-md">
      <span className="text-[11px] font-mono text-stone-500 font-bold uppercase tracking-wider flex items-center gap-1 mr-1">
        <Sparkles className="w-3 h-3 text-pink-500" />
        <span>ARENAS:</span>
      </span>
      {categories.map(cat => (
        <CategoryBadge
          key={cat}
          category={cat}
          size="sm"
          showIcon={true}
          showEmoji={false}
          showDot={selectedCategory === cat}
          clickable={!!onSelectCategory}
          isActive={selectedCategory === cat}
          onClick={() => onSelectCategory && onSelectCategory(cat)}
        />
      ))}
    </div>
  );
};
