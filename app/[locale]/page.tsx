"use client";

import { useState, Suspense, useEffect } from "react";
import { useTranslations } from "next-intl";
import { useGames } from "@/hooks/useGames";
import { GameCard } from "@/components/GameCard";
import { ProviderFilter } from "@/components/ProviderFilter";
import { SearchInput } from "@/components/SearchInput";
import { LanguageSwitcher } from "@/components/LanguageSwitcher";
import { GameCardSkeleton } from "@/components/GameCard";
import { ProviderFilterSkeleton } from "@/components/ProviderFilter";
// TODO: Implement Casino Page
// This page should:
// 1. Fetch games using useGames hook
// 2. Show loading state while fetching
// 3. Show empty state when no games match filters
// 4. Handle errors gracefully with retry button
// 5. Be fully responsive

function CasinoContent() {
  const t = useTranslations("casino");

  // TODO: Implement filter state
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedProvider, setSelectedProvider] = useState<string | null>(null);
  const [limit, setLimit] = useState(50);

  // TODO: Fetch games with filters
  // Pass both search and provider to useGames: { search: searchTerm, provider: selectedProvider }
  const { games, providers, isLoading, error, mutate } = useGames({ search: searchTerm, provider: selectedProvider ?? undefined });

  // TODO: Filter games by selected provider
  const filteredGames = games;
  const visibleGames = games.slice(0, limit);
  const loadingArray = Array.from({ length: 50 });

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const windowHeight = window.innerHeight;
      const fullHeight = document.body.offsetHeight;

      if (scrollTop + windowHeight >= fullHeight - 200) {
        setLimit((prev) => prev + 50);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setLimit(50);
  }, [searchTerm, selectedProvider]);
  // TODO: Show loading state
  // TIP: Use <GameCardSkeleton /> from "@/components/GameCard" to render skeleton placeholders in a grid
  if (isLoading) {
    return (
      <div className="">
        {/* Header */}

        <div className="flex justify-between">
          <div className="w-75 max-md:w-65">
            <SearchInput value={searchTerm} onChange={setSearchTerm} />
          </div>
          <div className="flex items-center justify-end gap-4">
            <LanguageSwitcher />
          </div>
        </div>

        {/* Provider Filter */}

        <ProviderFilterSkeleton />
        {/* Games Grid */}
        <div className="mt-5 grid grid-cols-6 gap-4 max-2xl:grid-cols-5 max-xl:grid-cols-4 max-lg:grid-cols-3 max-md:grid-cols-2">
          {loadingArray.map((_, index) => (
            <GameCardSkeleton key={index} index={index} className={index === 0 ? "col-span-2 row-span-2" : ""} />
          ))}
        </div>
      </div>
    );
  }

  // TODO: Show error state
  if (error) {
    return (
      <div className="py-12 text-center">
        <p className="text-sky-400">{t("error")}</p>
        <button onClick={() => mutate()} className="mt-4 rounded-lg bg-sky-400 px-4 py-2 text-white">
          {t("retry")}
        </button>
      </div>
    );
  }

  return (
    <div className="">
      {/* Header */}
      <div className="flex justify-between">
        <div className="w-75 max-md:w-65">
          <SearchInput value={searchTerm} onChange={setSearchTerm} />
        </div>
        <div className="flex items-center justify-end gap-4">
          <LanguageSwitcher />
        </div>
      </div>
      {/* Search */}

      {/* Provider Filter */}
      <ProviderFilter providers={providers} selectedProvider={selectedProvider} onChange={setSelectedProvider} />

      {/* Games Grid */}
      {filteredGames.length === 0 ? (
        <div className="py-12 text-center">
          <p className="text-xl text-gray-400">{t("noGames")}</p>
          <p className="text-gray-500">{t("noGamesDescription")}</p>
        </div>
      ) : (
        // TODO: Implement responsive games grid
        // - Refer to the Figma file for the grid layout and breakpoints
        // - First card should be visually featured/larger
        <div className="mt-5 grid grid-cols-6 gap-4 max-2xl:grid-cols-5 max-xl:grid-cols-4 max-lg:grid-cols-3 max-md:grid-cols-2">
          {visibleGames.map((game, index) => (
            <GameCard key={game.id} game={game} index={index} className={index === 0 ? "col-span-2 row-span-2" : ""} />
          ))}
        </div>
      )}
    </div>
  );
}

export default function CasinoPage() {
  return (
    <main className="min-h-screen">
      <div className="mx-auto mt-5 w-[90%]">
        <Suspense
          fallback={
            <div className="py-12 text-center">
              <div className="mx-auto h-8 w-8 animate-spin rounded-full border-4 border-gray-600 border-t-white" />
            </div>
          }
        >
          <CasinoContent />
        </Suspense>
      </div>
    </main>
  );
}
