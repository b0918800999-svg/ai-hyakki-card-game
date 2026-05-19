"use client";

import type { MemoryCard as MemoryCardType } from "../game/cards";

type MemoryCardProps = {
  card: MemoryCardType;
  onFlip: (id: string) => void;
  disabled: boolean;
};

export default function MemoryCard({ card, onFlip, disabled }: MemoryCardProps) {
  return (
    <button
      type="button"
      onClick={() => onFlip(card.id)}
      disabled={disabled}
      aria-label={card.label}
      className="flip-card h-28 w-full overflow-hidden rounded-[1.35rem] focus:outline-none focus-visible:ring-2 focus-visible:ring-rose-400/80 disabled:pointer-events-none sm:h-32"
    >
      <div
        className={`flip-card-inner ${card.flipped || card.matched ? "is-flipped" : ""}`}
      >
        <div className="flip-card-face flip-card-front bg-zinc-950/90 text-zinc-200">
          <div className="flex h-full w-full flex-col items-center justify-center gap-2 rounded-[1.35rem] border border-white/10 px-3 text-center">
            <span className="text-sm uppercase tracking-[0.2em] text-zinc-400">妖怪封印</span>
            <span className="text-3xl">❖</span>
            <span className="max-w-[8rem] text-[0.7rem] leading-5 text-zinc-500 sm:max-w-none">
              《百鬼夜行》
            </span>
          </div>
        </div>

        <div className="flip-card-face flip-card-back text-zinc-100">
          <div
            className="flex h-full w-full flex-col items-center justify-center gap-3 rounded-[1.35rem] border border-white/10 px-3 text-center"
            style={{
              backgroundImage: `linear-gradient(180deg, ${card.accent}22 0%, #090505 45%)`,
            }}
          >
            <div className="flex h-14 w-14 items-center justify-center rounded-full border border-white/10 bg-white/10 text-4xl backdrop-blur-sm">
              {card.emoji}
            </div>
            <div>
              <p className="text-sm uppercase tracking-[0.16em] text-zinc-300">
                {card.label}
              </p>
              <p className="mt-2 text-xs leading-5 text-zinc-100/90">
                {card.description}
              </p>
            </div>
          </div>
        </div>
      </div>
    </button>
  );
}
