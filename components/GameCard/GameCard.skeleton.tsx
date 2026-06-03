import { cn } from "@/lib/utils";

interface GameCardSkeletonProps {
  className?: string;
  index: number;
}

// TODO: Implement GameCardSkeleton component
// This component should:
// 1. Show a loading placeholder that matches GameCard dimensions
// 2. Use Tailwind's animate-pulse for loading animation
// 3. Be used when games are loading

export function GameCardSkeleton({ className, index }: GameCardSkeletonProps) {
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
      <div className="aspect-4/3 bg-[#2B2F33]" />

      <div className="space-y-2 p-3">
        <div className="h-4 w-3/4 rounded bg-[#2B2F33]" />
        <div className="h-3 w-1/2 rounded bg-[#2B2F33]" />
        <div className="h-3 w-[40%] rounded bg-[#2B2F33]" />
        <div className="h-3 w-[30%] rounded bg-[#2B2F33]" />
      </div>

      <div className="mt-auto flex justify-evenly pt-5">
        <div className={`rounded-md bg-[#2B2F33] ${index === 0 ? "px-18 py-6" : "px-10 py-4"}`} />
        <div className={`rounded-md bg-[#2B2F33] ${index === 0 ? "px-18 py-6" : "px-10 py-4"}`} />
      </div>
      <div className="p-4"></div>
    </div>
  );
}
