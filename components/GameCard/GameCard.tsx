"use client";

import { useTranslations } from "next-intl";
import { Game } from "@/types/game";
import { cn } from "@/lib/utils";
import Image from "next/image";
import { Star } from "lucide-react";

interface GameCardProps {
  game: Game;
  className?: string;
  index: number;
}

// TODO: Implement GameCard component
// This component should:
// 1. Display game image, name, and provider
// 2. Show "Play" and "Demo" buttons (buttons are non-functional)
// 3. Display game info: lines and volatility

export function GameCard({ game, className, index }: GameCardProps) {
  const t = useTranslations("casino");

  // TODO: Implement hover state
  // TODO: Implement play/demo button overlay (non-functional)
  // TODO: Add lazy loading for game images

  return (
    <div
      className={cn(
        "group relative flex h-full flex-col overflow-hidden rounded-lg bg-[#202427]",
        "transition-all duration-300 hover:shadow-xl hover:shadow-[#A7CEBA]/10",
        className
      )}
      data-testid="game-card"
    >
      {/* TODO: Implement game card content
          Suggested structure:
          - Image container with aspect ratio
          - Play/Demo buttons (non-functional)
          - Game info (name, provider, lines, volatility) */}
      <div className="relative aspect-4/3 w-full">
        <Image
          src={game.image}
          alt={game.image}
          fill
          sizes="100vw"
          style={{ objectFit: "cover" }}
          loading="lazy"
          onError={(e) => (e.currentTarget.src = "/fallback-image.webp")}
        />
      </div>

      <div className="flex flex-1 flex-col p-4">
        <p className={`line-clamp-1 text-white ${index === 0 ? "text-4xl max-sm:text-3xl" : "text-base"}`}>{game.name}</p>
        <p className={`line-clamp-1 text-[#878B8E] ${index === 0 ? "text-lg max-sm:text-base" : "text-sm max-md:text-[12px]"}`}>
          {t("provider")}: <span className="text-white">{game.provider}</span>
        </p>
        <div className="flex">
          <p className={`text-[#878B8E] ${index === 0 ? "text-lg max-sm:text-base" : "text-sm max-md:text-[12px]"}`}>{t("volatility")}: </p>
          <div className="ml-1 flex items-center gap-1">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star key={i} className={` ${index === 0 ? "h-4 w-4" : "h-3 w-3"} `} fill={i < Number(game.volatility) ? "#fff" : ""} />
            ))}
          </div>
        </div>

        <p className={`text-[#878B8E] ${index === 0 ? "text-lg max-sm:text-base" : "text-sm max-md:text-[12px]"}`}>
          {t("lines")}: <span className="text-white">{game.lines}</span>
        </p>
        <div className="mt-auto flex justify-evenly pt-5">
          <button
            className={`cursor-pointer rounded-md bg-[#A7CEBA] text-sm font-medium text-black transition-all duration-200 hover:scale-105 hover:brightness-110 active:scale-95 ${index === 0 ? "px-15 py-4 max-sm:px-12" : "px-6 py-2 max-sm:px-4"}`}
          >
            {t("play")}
          </button>
          <button
            className={`cursor-pointer rounded-md border border-[#A7CEBA] text-sm font-medium text-white transition-all duration-200 hover:bg-[#A7CEBA] hover:text-black active:scale-95 ${index === 0 ? "px-15 py-4 max-sm:px-12" : "px-6 py-2 max-sm:px-4"}`}
          >
            {t("demo")}
          </button>
        </div>
      </div>
    </div>
  );
}
