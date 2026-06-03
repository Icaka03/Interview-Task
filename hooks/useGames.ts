import { Game, GamesResponse, FilterOptions, RawData, Providers } from "@/types/game";
import { imageNormalizer } from "@/lib";
import useSWR from "swr";
import { BASE_URL } from "@/lib";
// TODO: Define the shape of a single game object returned by the external API (interface ExternalGame)

// TODO: Define the shape of the full API response (interface ExternalGamesResponse)

// TODO: Define the CDN URL constant for the games endpoint
// https://cdn.palmsbet.com/static/games_bg.json

// TODO: Implement the fetcher function
// It should:
// 1. Fetch from the CDN URL
// 2. Throw an error if the response is not ok
// 3. Parse the JSON response
// 4. Map each external game to the app's Game interface:
//    - id: parse to number if needed
//    - name: game name
//    - provider: vendor_code field
//    - image: transform active_image:
//      - If active_image includes "/images/gamesImages/":
//        prefix CDN_URL and replace "/images/gamesImages/" with "images/legacy/gamesImages/"
//      - Else (e.g., https://gis-static.com/game.jpg): use active_image as-is without any changes
//    - lines: lines field
//    - volatility: volatility field
// 5. Extract a unique list of provider codes
// 6. Return { games, providers }
// const BASE_URL = "https://cdn.palmsbet.com/static/games_bg.json";
/**
 * Custom hook for fetching and filtering casino games from the CDN.
 * Uses SWR for caching and revalidation.
 * @param options - Optional filter criteria (search term, provider code).
 * @returns Object containing filtered games, provider list, loading/error state, and a mutate function for re-fetching.
 */

async function fetchGames() {
  const res = await fetch(BASE_URL);
  if (!res.ok) throw new Error(`There was a problem ${res.status}`);
  const data: RawData = await res.json();
  console.log("Fetched data:", data);
  const games: Game[] = Object.values(data.game_list).map((game) => ({
    id: game.id,
    name: game.name,
    provider: game.vendor_code,
    image: imageNormalizer(game.img_primary),
    lines: game.lines,
    volatility: game.volatility,
  }));

  return games;
}

export function useGames(options?: FilterOptions) {
  const { data, error, isLoading, mutate } = useSWR(BASE_URL, fetchGames, {
    revalidateOnFocus: false,
    dedupingInterval: 5 * 60 * 1000,
    keepPreviousData: true,
  });
  console.log(" search options = " + options?.search);
  const allGames: Game[] = data ?? [];

  // TODO: Use SWR to fetch games with the fetcher above
  // Suggested SWR options: revalidateOnFocus: false, dedupingInterval: 5 minutes
  let filteredGames: Game[];
  // TODO: Filter games by provider (options?.provider)
  // TODO: Filter games by search term (options?.search) — match against name and provider

  if (options?.provider) {
    filteredGames = allGames.filter((game) => game.provider === options.provider);
  } else {
    filteredGames = allGames;
  }

  if (options?.search) {
    filteredGames = filteredGames.filter((game) => game.name.toLowerCase().includes(options.search!.toLowerCase()));
  }

  const providers = [...new Set(allGames.map((g) => g.provider))];

  return {
    games: filteredGames,
    providers,
    isLoading,
    error,
    mutate,
  };
}
